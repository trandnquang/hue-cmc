import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";

export default async function ReturnPage(props: { params: Promise<{ ma_phieu: string }> }) {
  const params = await props.params;
  const invoice = await prisma.phieuThue.findUnique({
     where: { ma_phieu: params.ma_phieu },
     include: { khach_hang: true }
  });

  if (!invoice) {
      return (
          <div className="p-8 text-center text-muted-foreground">Không tìm thấy Hóa đơn Check-in cho mã truy xuất này.</div>
      )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto border bg-card rounded-2xl shadow mt-6">
       <h1 className="text-3xl font-bold text-primary mb-2">Check-in: {params.ma_phieu}</h1>
       <p className="text-secondary-foreground font-medium mb-8">Khách hàng: {invoice.khach_hang.ho_va_ten}</p>
       
       <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-xl font-bold mb-6">
           KHU VỰC THỬ NGHIỆM - Đã chặn các payload độc hại.
       </div>
       <Button className="w-full h-12 bg-primary">Xác nhận thu hồi rủi ro (Execute)</Button>
    </div>
  )
}
