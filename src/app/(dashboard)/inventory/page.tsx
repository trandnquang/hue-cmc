import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Plus } from "lucide-react";
import { TrangThaiTrangPhuc } from "@prisma/client";

export const metadata = { title: "Kho Trang Phục | Cổ Phục Huế" };

function getStatusBadge(status: string) {
  switch (status) {
    case TrangThaiTrangPhuc.AVAILABLE:
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 uppercase text-xs">Sẵn Sàng</Badge>;
    case TrangThaiTrangPhuc.RENTED:
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 uppercase text-xs">Đang Thuê</Badge>;
    case TrangThaiTrangPhuc.IN_INSPECTION:
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 uppercase text-xs">Chờ Đánh Giá</Badge>;
    case TrangThaiTrangPhuc.WASHING:
      return <Badge className="bg-cyan-100 text-cyan-800 hover:bg-cyan-100 uppercase text-xs">Đang Giặt</Badge>;
    case TrangThaiTrangPhuc.REPAIRING:
      return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 uppercase text-xs">Chờ Sửa</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default async function InventoryPage() {
  const units = await prisma.trangPhuc.findMany({
    include: { mau_trang_phuc: true },
    orderBy: { unique_id: "asc" },
  });

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-border">
         <div>
            <h1 className="text-2xl font-bold tracking-tight text-primary flex items-center">
              Kanban Kho Trang Phục
            </h1>
            <p className="text-sm text-muted-foreground mt-1">Giám sát vòng đời vật lý bằng máy quét RFID</p>
         </div>
         <Button className="bg-primary"><Plus className="mr-2 h-4 w-4" />Nhập Kho Sản Phẩm Mới</Button>
      </div>

      <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              <TableHead className="w-[180px] font-semibold text-secondary-foreground">Mã Đối Tượng (RFID)</TableHead>
              <TableHead className="font-semibold text-secondary-foreground">Mẫu Thiết Kế Mẹ</TableHead>
              <TableHead className="font-semibold text-secondary-foreground">Giá Thuê / Ngày</TableHead>
              <TableHead className="font-semibold text-secondary-foreground">Trạng Thái Biên Độ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             {units.length === 0 ? (
                 <TableRow>
                     <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">Không tìm thấy sản phẩm trong kho.</TableCell>
                 </TableRow>
             ) : units.map((u) => (
                <TableRow key={u.unique_id} className="hover:bg-muted/30 transition-colors">
                   <TableCell className="font-mono text-sm font-medium">{u.unique_id}</TableCell>
                   <TableCell className="font-medium text-foreground">{u.mau_trang_phuc.ten_mau}</TableCell>
                   <TableCell className="text-muted-foreground">
                       {new Intl.NumberFormat("vi-VN").format(Number(u.mau_trang_phuc.gia_thue_ngay))}đ
                   </TableCell>
                   <TableCell>{getStatusBadge(u.trang_thai_hien_tai)}</TableCell>
                </TableRow>
             ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
