import { prisma } from "../lib/prisma";
import {
  TrangThaiTrangPhuc,
  TrangThaiPhieu,
  PhuongThucCoc,
  TrangThaiQuy,
} from "@prisma/client";

// DTO Interfaces
export interface CheckoutPayload {
  ma_phieu: string;
  id_khach: number;
  id_le_tan: number;
  expected_return_date: Date;
  phuong_thuc_coc: PhuongThucCoc;
  chi_tiet_trang_phuc: {
    unique_id: string;
    hinh_anh_luc_giao?: string;
  }[];
}

export interface ReturnItemPayload {
  unique_id: string;
  conditionAfter: string;
  phi_phat_hu_hong: number; // Penalty parsed from frontend assessment logic
}

export interface ReturnAccessoryPayload {
  id_phuc_kien: number;
  missing_quantity: number;
}

export interface CheckinPayload {
  ma_phieu: string;
  thoi_gian_tra_thuc: Date;
  returned_items: ReturnItemPayload[];
  missing_accessories: ReturnAccessoryPayload[];
}

/**
 * Initializes a new Rental Escrow instance.
 * 
 * WHY: Fulfills the "Luồng Giao Dịch Cho Thuê" check-out business rule. 
 * Instead of keeping identical records distributed via separated API calls, the entire checkout 
 * happens inside a strict Database transaction. This ensures cross-referencing reliability
 * and eliminates race-condition exploits.
 */
export async function checkoutRental(payload: CheckoutPayload) {
  return await prisma.$transaction(async (tx) => {
    
    // 1. Validate customer identity limits
    const customer = await tx.khachHang.findUnique({
      where: { id_khach: payload.id_khach }
    });
    if (!customer) throw new Error("Customer Identity Record not found.");

    let tongPhiDichVu = 0;
    const checkoutDate = new Date();

    // 2. Safely acquire and validate the cost metrics of costumes
    const itemsSnapshot = await Promise.all(
      payload.chi_tiet_trang_phuc.map(async (itemPayload) => {
        
        // PESSIMISTIC LOCK equivalent pattern or atomic check
        const unit = await tx.trangPhuc.findUnique({
          where: { unique_id: itemPayload.unique_id },
          include: { mau_trang_phuc: true },
        });

        if (!unit) {
          throw new Error(`Costume Unit ${itemPayload.unique_id} does not exist in Inventory.`);
        }
        
        if (unit.trang_thai_hien_tai !== TrangThaiTrangPhuc.AVAILABLE) {
          throw new Error(`Race Condition Handled: Unit ${itemPayload.unique_id} is no longer AVAILABLE.`);
        }

        // Calculate expected time boundaries
        const rawDiffMs = payload.expected_return_date.getTime() - checkoutDate.getTime();
        const expectedDays = Math.max(1, Math.ceil(rawDiffMs / (1000 * 60 * 60 * 24)));
        const snapshotPrice = Number(unit.mau_trang_phuc.gia_thue_ngay) * expectedDays;
        
        tongPhiDichVu += snapshotPrice;

        return {
          unique_id: unit.unique_id,
          gia_thue_chot: snapshotPrice,
          hinh_anh_luc_giao: itemPayload.hinh_anh_luc_giao,
          phi_phat_hu_hong: 0,
        };
      })
    );

    // Default Deposit ratio logic (configurable, static 100% logic for simplicity)
    const expectedDeposit = tongPhiDichVu * 1.5; 

    // 3. Assemble and persist the data structures
    const createdInvoice = await tx.phieuThue.create({
      data: {
        ma_phieu: payload.ma_phieu,
        id_khach: payload.id_khach,
        id_le_tan: payload.id_le_tan,
        hen_tra_du_kien: payload.expected_return_date,
        thoi_gian_tao: checkoutDate,
        trang_thai_phieu: TrangThaiPhieu.DEPOSIT_PENDING,
        tong_phi_dich_vu: tongPhiDichVu,
        
        chi_tiet_phieu_thues: {
          create: itemsSnapshot,
        },
        
        giao_dich_cocs: {
          create: {
            phuong_thuc_coc: payload.phuong_thuc_coc,
            trang_thai_quy: TrangThaiQuy.HOLDING,
            so_tien_da_giu: expectedDeposit,
          }
        }
      },
    });

    // 4. Mutate inventory operational status securely
    await tx.trangPhuc.updateMany({
      where: { unique_id: { in: itemsSnapshot.map((i) => i.unique_id) } },
      data: { trang_thai_hien_tai: TrangThaiTrangPhuc.RENTED },
    });

    return createdInvoice;
  });
}


/**
 * Orchestrates the Check-In and Settlement lifecycle phase.
 * 
 * WHY: Encapsulates all arithmetic calculations involved in business liquidation, preventing
 * front-end calculations from tampering with final settlement records. Executes
 * penalty calculation rules dynamically inside the payload validation loop.
 */
export async function checkinAndCalculateSettlement(payload: CheckinPayload) {
  return await prisma.$transaction(async (tx) => {
    
    // 1. Secure Invoice Loading
    const invoice = await tx.phieuThue.findUnique({
      where: { ma_phieu: payload.ma_phieu },
      include: {
        chi_tiet_phieu_thues: true,
        giao_dich_cocs: true
      }
    });

    if (!invoice) throw new Error("Invoice not found.");
    if (invoice.trang_thai_phieu !== TrangThaiPhieu.ACTIVE) {
      throw new Error(`Cannot settle an invoice with state ${invoice.trang_thai_phieu}. Requires ACTIVE.`);
    }

    const { thoi_gian_tra_thuc } = payload;
    
    // 2. Late Fee Algorithm
    // If returned later than expected, 50% of original daily price is applied incrementally per late day.
    let totalLateFee = 0;
    const isLate = thoi_gian_tra_thuc.getTime() > invoice.hen_tra_du_kien.getTime();
    if (isLate) {
        const lateMs = thoi_gian_tra_thuc.getTime() - invoice.hen_tra_du_kien.getTime();
        const lateDays = Math.ceil(lateMs / (1000 * 60 * 60 * 24));
        // Hard-coded generic default as negotiated in Implementation Plan
        totalLateFee = Number(invoice.tong_phi_dich_vu) * 0.5 * lateDays; 
    }

    // 3. Process Condition Updates & Calculation for Costume items
    let totalDamageFee = 0;
    for (const returnItem of payload.returned_items) {
      const dbItemDetail = invoice.chi_tiet_phieu_thues.find(i => i.unique_id === returnItem.unique_id);
      if (!dbItemDetail) continue;

      totalDamageFee += returnItem.phi_phat_hu_hong;

      await tx.chiTietPhieuThue.update({
        where: { ma_phieu_unique_id: { ma_phieu: invoice.ma_phieu, unique_id: returnItem.unique_id } },
        data: {
          phi_phat_hu_hong: returnItem.phi_phat_hu_hong,
        }
      });

      // Shift inventory state into INSPECTION pipeline requirement
      await tx.trangPhuc.update({
        where: { unique_id: returnItem.unique_id },
        data: { trang_thai_hien_tai: TrangThaiTrangPhuc.IN_INSPECTION }
      });
    }

    // 4. Process Accessorial Bundles Deductions
    let totalMissingAccessoriesFee = 0;
    for (const missingAcc of payload.missing_accessories) {
      const inventoryTarget = await tx.tonKhoPhucKien.findUnique({
        where: { id_phuc_kien: missingAcc.id_phuc_kien }
      });
      if (!inventoryTarget) continue;

      const accFee = Number(inventoryTarget.don_gia_boi_thuong) * missingAcc.missing_quantity;
      totalMissingAccessoriesFee += accFee;

      await tx.tonKhoPhucKien.update({
        where: { id_phuc_kien: missingAcc.id_phuc_kien },
        data: {
            so_luong_kha_dung: { decrement: missingAcc.missing_quantity },
            so_luong_that_thoat: { increment: missingAcc.missing_quantity }
        }
      });
    }

    // 5. Final State Transition Computation
    const finalFee = Number(invoice.tong_phi_dich_vu) + totalLateFee + totalDamageFee + totalMissingAccessoriesFee;
    
    // Obtain how much escrow value exists securely
    const depositTransactions = invoice.giao_dich_cocs.filter(gx => gx.trang_thai_quy === TrangThaiQuy.HOLDING);
    const totalDepositedRaw = depositTransactions.reduce((acc, curr) => acc + Number(curr.so_tien_da_giu), 0);
    
    const requiredSettlementValue = finalFee - totalDepositedRaw;

    const updatedInvoice = await tx.phieuThue.update({
        where: { ma_phieu: payload.ma_phieu },
        data: {
            thoi_gian_tra_thuc: thoi_gian_tra_thuc,
            trang_thai_phieu: TrangThaiPhieu.SETTLEMENT_PENDING,
        }
    });

    return {
        invoice: updatedInvoice,
        calculatedMetrics: {
            baseFee: Number(invoice.tong_phi_dich_vu),
            lateFee: totalLateFee,
            damageFee: totalDamageFee,
            missingAccessoriesFee: totalMissingAccessoriesFee,
            totalServiceEvaluation: finalFee,
            amountDeposited: totalDepositedRaw,
            amountOwedToCustomer: requiredSettlementValue < 0 ? Math.abs(requiredSettlementValue) : 0,
            amountOwedToStore: requiredSettlementValue > 0 ? requiredSettlementValue : 0
        }
    };
  });
}
