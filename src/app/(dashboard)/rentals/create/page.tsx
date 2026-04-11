import { prisma } from "@/lib/prisma";
import { CreateRentalForm } from "./_components/create-rental-form";

export const metadata = { title: "Tạo Phiếu Thuê Mới | POS" };

export default async function CreateRentalPage() {
  // Truy vấn Data từ Postgres bằng Zero-Latency RSC Server Component Pattern
  const customers = await prisma.khachHang.findMany({ select: { id_khach: true, ho_va_ten: true, so_dien_thoai: true } });
  
  const availableItems = await prisma.trangPhuc.findMany({ 
      where: { trang_thai_hien_tai: "AVAILABLE" },
      include: { mau_trang_phuc: true }
  });

  const serializedItems = availableItems.map(item => ({
      unique_id: item.unique_id,
      mau_trang_phuc: {
          ten_mau: item.mau_trang_phuc.ten_mau,
          gia_thue_ngay: Number(item.mau_trang_phuc.gia_thue_ngay)
      }
  }));

  return (
    <div className="max-w-6xl mx-auto py-6 animate-in slide-in-from-left-4 duration-500">
       <div className="mb-8 border-b pb-6">
           <h1 className="text-3xl font-extrabold tracking-tight text-primary">Điểm Bán Hàng (POS Check-out)</h1>
           <p className="text-muted-foreground mt-2">Hệ thống tính cọc (Escrow) tự động bằng thuật toán VietQR Kỹ Thuật Số.</p>
       </div>
       
       <CreateRentalForm customers={customers} availableItems={serializedItems} />
    </div>
  )
}
