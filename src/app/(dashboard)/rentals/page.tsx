import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";
import { TrangThaiQuy } from "@prisma/client";

export const metadata = {
  title: "Danh Sách Phiếu Thuê | Cổ Phục Huế",
};

function getRentalStatusBadge(status: string) {
  switch (status) {
    case "DRAFT":
      return <Badge variant="outline">Mới Tạo</Badge>;
    case "DEPOSIT_PENDING":
      return <Badge className="bg-orange-500 hover:bg-orange-600 text-white">Chờ Cọc</Badge>;
    case "ACTIVE":
      return <Badge className="bg-primary hover:bg-primary/90 text-primary-foreground">Khách Đang Giữ</Badge>;
    case "SETTLEMENT_PENDING":
      return <Badge className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">Chờ Thanh Toán</Badge>;
    case "COMPLETED":
      return <Badge className="bg-green-600 hover:bg-green-700">Hoàn Tất</Badge>;
    case "CANCELLED":
      return <Badge variant="outline" className="text-gray-500 border-gray-500">Hủy</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default async function RentalsPage() {
  const rentals = await prisma.phieuThue.findMany({
    include: {
      khach_hang: true,
      chi_tiet_phieu_thues: true,
      giao_dich_cocs: true
    },
    orderBy: { thoi_gian_tao: "desc" },
    take: 100, // Limit for POS
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Điều Phối Giao Dịch</h1>
          <p className="text-muted-foreground text-sm">
            Quản lý vòng đời thuê (Check-out/Check-in) và trạng thái cầm cố Escrow.
          </p>
        </div>
        <Link href="/rentals/create" passHref>
          <Button className="bg-primary shadow-md hover:shadow-lg">
            <Plus className="mr-2 h-4 w-4" />
            Lập phiếu thuê mới
          </Button>
        </Link>
      </div>

      <div className="rounded-md border bg-card shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[120px]">Mã Phiếu</TableHead>
              <TableHead>Khách Hàng</TableHead>
              <TableHead>Ngày Thuê</TableHead>
              <TableHead>Hẹn Trả</TableHead>
              <TableHead>SL Đồ</TableHead>
              <TableHead>Số Dư Ký Quỹ</TableHead>
              <TableHead>Trạng Thái</TableHead>
              <TableHead className="text-right">Tác vụ lưới</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rentals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                  Hiện chưa có bất kỳ giao dịch nào.
                </TableCell>
              </TableRow>
            ) : (
              rentals.map((rental) => {
                const isLate = rental.trang_thai_phieu === "ACTIVE" && new Date().getTime() > rental.hen_tra_du_kien.getTime();
                
                const holdingEscrow = rental.giao_dich_cocs
                  .filter(c => c.trang_thai_quy === TrangThaiQuy.CAPTURED || c.trang_thai_quy === TrangThaiQuy.HOLDING)
                  .reduce((acc, curr) => acc + Number(curr.so_tien_da_giu), 0);

                return (
                  <TableRow key={rental.ma_phieu} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-semibold text-primary">
                      {rental.ma_phieu}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{rental.khach_hang.ho_va_ten}</div>
                      <div className="text-xs text-muted-foreground">{rental.khach_hang.so_dien_thoai}</div>
                    </TableCell>
                    <TableCell>
                      {format(rental.thoi_gian_tao, "dd/MM/yyyy HH:mm")}
                    </TableCell>
                    <TableCell>
                      <span className={isLate ? "text-destructive font-bold flex items-center" : ""}>
                        {format(rental.hen_tra_du_kien, "dd/MM/yyyy HH:mm")}
                        {isLate && <span className="ml-2 w-2 h-2 bg-destructive rounded-full" />}
                      </span>
                    </TableCell>
                    <TableCell>{rental.chi_tiet_phieu_thues.length} PCS</TableCell>
                    <TableCell className="font-mono text-sm">
                      {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(holdingEscrow)}
                    </TableCell>
                    <TableCell>{getRentalStatusBadge(rental.trang_thai_phieu)}</TableCell>
                    <TableCell className="text-right">
                      {rental.trang_thai_phieu === "ACTIVE" ? (
                        <Link href={`/rentals/${rental.ma_phieu}/return`}>
                          <Button variant="secondary" size="sm" className="font-semibold">Bắt đầu Trả/Nhập Kho</Button>
                        </Link>
                      ) : rental.trang_thai_phieu === "SETTLEMENT_PENDING" ? (
                         <Button variant="destructive" size="sm">Quyết toán Thu/Chi</Button>
                      ) : (
                        <Button variant="ghost" size="sm">Xem log</Button>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
