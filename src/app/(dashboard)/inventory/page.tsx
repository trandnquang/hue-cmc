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
import { QrActionModal } from "@/components/inventory/qr-action-modal";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Kho Trang Phục | Cổ Phục Huế",
};

function getStatusBadge(status: string) {
  switch (status) {
    case "SAN_SANG":
      return <Badge className="bg-green-500 hover:bg-green-600">Sẵn sàng</Badge>;
    case "DANG_CHO_THUE":
      return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Đang thuê</Badge>;
    case "DANG_GIAT":
      return <Badge variant="outline" className="text-cyan-600 border-cyan-600">Đang giặt</Badge>;
    case "DANG_SUA":
      return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Đang sửa</Badge>;
    case "HU_HONG":
      return <Badge variant="destructive">Hư hỏng</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default async function InventoryPage() {
  const units = await prisma.costumeUnit.findMany({
    include: {
      design: {
        include: { category: true },
      },
    },
    orderBy: { id: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Kho Trang Phục (Unique ID)</h1>
          <p className="text-muted-foreground text-sm">
            Quản lý từng đơn vị trang phục vật lý.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <QrActionModal />
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nhập sản phẩm mới
          </Button>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Mã QR</TableHead>
              <TableHead>Loại</TableHead>
              <TableHead>Tên Mẫu</TableHead>
              <TableHead>Màu / Size</TableHead>
              <TableHead>Giá thuê</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Hành động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {units.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  Không có dữ liệu trang phục.
                </TableCell>
              </TableRow>
            ) : (
              units.map((unit) => (
                <TableRow key={unit.id}>
                  <TableCell className="font-medium">{unit.id}</TableCell>
                  <TableCell>{unit.design.category.name}</TableCell>
                  <TableCell>{unit.design.name}</TableCell>
                  <TableCell>
                    {unit.color || "N/A"} / {unit.size || "N/A"}
                  </TableCell>
                  <TableCell>
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(Number(unit.design.baseRentalPrice))}
                  </TableCell>
                  <TableCell>{getStatusBadge(unit.status)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      Chi tiết
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
