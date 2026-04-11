import { prisma } from "../lib/prisma";
import { TrangThaiTrangPhuc } from "@prisma/client";

/**
 * Valid state transitions mapping.
 * 
 * WHY: As defined in Business Logic Document §2.1 (Finite State Machine Modeling), 
 * physical assets cannot jump states randomly. A strict precondition enforces that
 * an item must be verified during check-in before being repaired or washed.
 */
const VALID_TRANSITIONS: Record<TrangThaiTrangPhuc, TrangThaiTrangPhuc[]> = {
  AVAILABLE: ["RENTED", "RETIRED"],
  RENTED: ["IN_INSPECTION"],
  IN_INSPECTION: ["AVAILABLE", "WASHING", "REPAIRING", "RETIRED"],
  WASHING: ["AVAILABLE", "RETIRED"],
  REPAIRING: ["AVAILABLE", "RETIRED"],
  RETIRED: [],
};

/**
 * Validates and executes physical asset state transitions.
 * 
 * WHY: Isolates the Inventory state machine logic from UI and prevents unauthorized 
 * modifications that bypass quality assurance checks. Enforces strict validation rules
 * and leverages Prisma transactions for integrity.
 * 
 * @param uniqueId The physical barcode/RFID identifier of the costume.
 * @param targetState The intended future state.
 * @returns The updated costume entry.
 * @throws Error if the transition is impossible.
 */
export async function updateCostumeState(uniqueId: string, targetState: TrangThaiTrangPhuc) {
  return await prisma.$transaction(async (tx) => {
    // 1. Lock reading the target costume to prevent race conditions
    const item = await tx.trangPhuc.findUnique({
      where: { unique_id: uniqueId },
    });

    if (!item) {
      throw new Error(`Costume Unit ${uniqueId} not found.`);
    }

    // 2. Validate finite state machine guard conditions
    const allowedNextStates = VALID_TRANSITIONS[item.trang_thai_hien_tai];
    if (!allowedNextStates.includes(targetState)) {
      throw new Error(
        `Invalid Transition: Cannot change state from ${item.trang_thai_hien_tai} directly to ${targetState}.`
      );
    }

    // 3. Mutate the state
    return await tx.trangPhuc.update({
      where: { unique_id: uniqueId },
      data: { trang_thai_hien_tai: targetState },
    });
  });
}

/**
 * Deducts accessories from expected operational capacity due to loss or unrepairable damage.
 * 
 * WHY: Accessories operate on volume (Set/Bundle Logic) instead of Individual Unique IDs (O(1) updates vs O(N)). 
 * Loss causes 'so_luong_kha_dung' to decrease and 'so_luong_that_thoat' to increase.
 * 
 * @param accessoryId System ID of the accessory.
 * @param missingQuantity Number of units lost on this penalty operation.
 */
export async function registerMissingAccessory(accessoryId: number, missingQuantity: number) {
  if (missingQuantity <= 0) return;

  return await prisma.$transaction(async (tx) => {
    const accessory = await tx.tonKhoPhucKien.findUnique({
      where: { id_phuc_kien: accessoryId },
    });

    if (!accessory) {
      throw new Error(`Accessory ID ${accessoryId} not found.`);
    }

    if (accessory.so_luong_kha_dung < missingQuantity) {
      throw new Error(
        `Logical inconsistency: Missing quantity (${missingQuantity}) exceeds available operational record (${accessory.so_luong_kha_dung}).`
      );
    }

    return await tx.tonKhoPhucKien.update({
      where: { id_phuc_kien: accessoryId },
      data: {
        so_luong_kha_dung: { decrement: missingQuantity },
        so_luong_that_thoat: { increment: missingQuantity },
      },
    });
  });
}
