import { z } from "zod";
import { PhuongThucCoc } from "@prisma/client";

/**
 * WHY: Cổng gác (Gatekeeper) khắt khe nhằm đảm bảo mọi request lập phiếu thuê
 * đều thỏa mãn tính chất toàn vẹn (Data Integrity) tại tầng Network trước khi đụng vào Prisma.
 */
export const checkoutSchema = z.object({
  ma_phieu: z.string().regex(/^PT-\d{6}-\d{3}$/, "Mã phiếu không hợp lệ (Ví dụ: PT-260411-001)"),
  id_khach: z.number().positive(),
  id_le_tan: z.number().positive(),
  expected_return_date: z.string().datetime(),
  phuong_thuc_coc: z.nativeEnum(PhuongThucCoc),
  chi_tiet_trang_phuc: z.array(
    z.object({
      unique_id: z.string().min(3),
      hinh_anh_luc_giao: z.string().optional(),
    })
  ).min(1, "Bắt buộc chọn ít nhất 1 trang phục"),
});

/**
 * WHY: Đóng gói chặt chẽ các thông số khai báo rủi ro về thời gian và tài sản từ Frontend
 * ngăn chặn khai thác gửi lên số âm để lừa thuật toán khấu hao tài chính.
 */
export const checkinSchema = z.object({
  ma_phieu: z.string().regex(/^PT-\d{6}-\d{3}$/),
  thoi_gian_tra_thuc: z.string().datetime(),
  returned_items: z.array(
    z.object({
      unique_id: z.string(),
      conditionAfter: z.string().min(1),
      phi_phat_hu_hong: z.number().min(0, "Phí phạt không được là số âm")
    })
  ),
  missing_accessories: z.array(
    z.object({
      id_phuc_kien: z.number().positive(),
      missing_quantity: z.number().min(1)
    })
  )
});
