"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { CostumeStatus, DepositStatus, DepositType, RentalStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

export type CreateRentalPayload = {
  customerId: string; // If customer exists, we use this id
  newCustomer?: { name: string; phone: string; address?: string }; // Or we create a new one
  costumeUnitIds: string[]; // List of scanned TP-XXXX ids
  accessoryItems: { accessoryId: string; quantityToRent: number }[];
  expectedReturnDays: number;
  depositType: DepositType;
  cccdNumber: string;
  cccdName: string;
  depositAmount: number;
};

export async function createRentalOrder(data: CreateRentalPayload) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  return await prisma.$transaction(async (tx) => {
    // 1. Resolve Customer
    let resolvedCustomerId = data.customerId;
    if (!resolvedCustomerId && data.newCustomer) {
      const newCust = await tx.customer.create({
        data: {
          name: data.newCustomer.name,
          phone: data.newCustomer.phone,
          address: data.newCustomer.address,
        },
      });
      resolvedCustomerId = newCust.id;
    }

    if (!resolvedCustomerId) throw new Error("Yêu cầu thông tin khách hàng");

    // 2. Resolve Costumes & Validate
    const units = await tx.costumeUnit.findMany({
      where: { id: { in: data.costumeUnitIds } },
      include: { design: true },
    });

    if (units.length !== data.costumeUnitIds.length) {
      throw new Error("Một số mã trang phục không tồn tại trong hệ thống");
    }

    for (const unit of units) {
      if (unit.status !== CostumeStatus.SAN_SANG) {
        throw new Error(`Trang phục ${unit.id} đang ở trạng thái ${unit.status}, không thể cho thuê.`);
      }
    }

    // 3. Resolve Accessories
    // (Here we skip strict inventory validation for demo simplicity, but assume it's valid)
    const accs = await tx.accessory.findMany({
      where: { id: { in: data.accessoryItems.map((a) => a.accessoryId) } },
    });

    // 4. Calculate total estimated rent
    const durationMultiplier = data.expectedReturnDays; // Usually basePrice per day
    let totalRent = 0;
    
    // Prepare nested writes for items
    const costumeItemCreates = units.map((u) => {
      const p = Number(u.design.baseRentalPrice) * durationMultiplier;
      totalRent += p;
      return {
        costumeUnitId: u.id,
        rentalPriceSnapshot: p,
      };
    });

    const accessoryItemCreates = data.accessoryItems.map((reqA) => {
      const accModel = accs.find((a) => a.id === reqA.accessoryId);
      const val = Number(accModel?.baseValue || 0);
      return {
        accessoryId: reqA.accessoryId,
        quantityIssued: reqA.quantityToRent,
        quantityReturned: 0,
        unitValueSnapshot: val,
      };
    });

    // 5. Create Rental Order + Deposit (Nested Write)
    const order = await tx.rentalOrder.create({
      data: {
        customerId: resolvedCustomerId,
        createdByUserId: session.user.id,
        expectedReturn: new Date(Date.now() + durationMultiplier * 24 * 60 * 60 * 1000),
        depositAmount: data.depositAmount,
        totalRentalFee: totalRent,
        status: RentalStatus.DANG_THUE,
        costumeItems: { create: costumeItemCreates },
        accessoryItems: { create: accessoryItemCreates },
        deposit: {
          create: {
            depositType: data.depositType,
            cccdNumber: data.cccdNumber,
            cccdName: data.cccdName.toUpperCase(),
            depositAmount: data.depositAmount,
            receivedByUserId: session.user.id,
            status: DepositStatus.CHUA_HOAN_TRA,
          },
        },
      },
    });

    // 6. Update Unit Statuses
    await tx.costumeUnit.updateMany({
      where: { id: { in: data.costumeUnitIds } },
      data: {
        status: CostumeStatus.DANG_CHO_THUE,
        statusUpdatedByUserId: session.user.id,
      },
    });

    return order;
  });
}
// Add to end of src/app/actions/rental.actions.ts (We will replace later)
export type ReturnRentalItem = {
  costumeUnitId: string;
  conditionAfter: string;
  damageFee: number;
};

export type ReturnRentalPayload = {
  rentalOrderId: string;
  returnedItems: ReturnRentalItem[];
  extraLateFee: number;
};

export async function returnRentalOrder(data: ReturnRentalPayload) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  return await prisma.$transaction(async (tx) => {
    const order = await tx.rentalOrder.findUnique({
      where: { id: data.rentalOrderId },
      include: { costumeItems: true, deposit: true },
    });

    if (!order) throw new Error("Phiếu thuê không tồn tại.");
    if (order.status === RentalStatus.DA_TRA_DU) throw new Error("Phiếu thuê đã được đóng.");

    // Update returned items
    let totalDamage = 0;
    for (const item of data.returnedItems) {
      await tx.rentalCostumeItem.update({
        where: {
          rentalOrderId_costumeUnitId: {
            rentalOrderId: data.rentalOrderId,
            costumeUnitId: item.costumeUnitId,
          },
        },
        data: {
          conditionAfter: item.conditionAfter,
          damageFee: item.damageFee,
        },
      });
      totalDamage += item.damageFee;

      // Determine unit's new condition
      const newStatus = item.damageFee > 0 ? CostumeStatus.DANG_SUA : CostumeStatus.SAN_SANG;
      await tx.costumeUnit.update({
        where: { id: item.costumeUnitId },
        data: { status: newStatus, statusUpdatedByUserId: session.user.id },
      });
    }

    // Update Rental Order
    const updatedOrder = await tx.rentalOrder.update({
      where: { id: data.rentalOrderId },
      data: {
        status: RentalStatus.DA_TRA_DU,
        actualReturn: new Date(),
        returnedByUserId: session.user.id,
        lateFee: data.extraLateFee,
        damageFee: totalDamage,
        totalRentalFee: order.totalRentalFee + data.extraLateFee + totalDamage,
      },
    });

    // Update Deposit (Hoàn trả)
    if (order.deposit) {
      await tx.digitalDeposit.update({
        where: { id: order.deposit.id },
        data: {
          status: DepositStatus.DA_HOAN_TRA,
          returnedAt: new Date(),
          returnedByUserId: session.user.id,
        },
      });
    }

    return updatedOrder;
  });
}
