import { z } from "zod";
import { TrangThaiTrangPhuc } from "@prisma/client";

/**
 * WHY: Giới hạn các điểm vào API để không nhận các chuỗi trạng thái rác
 * phá vỡ State Machine của Cổ Phục Huế.
 */
export const inventoryStateSchema = z.object({
  new_state: z.nativeEnum(TrangThaiTrangPhuc)
});
