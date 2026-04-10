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

export const metadata = {
  title: "Danh Sách Phiếu Thuê | Cổ Phục Huế",
};

function getRentalStatusBadge(status: string) {
  switch (status) {
    case "DANG_THUE":
      return <Badge className="bg-blue-500 hover:bg-blue-600">Đang thuê</Badge>;
    case "QUA_HAN":
      return <Badge variant="destructive">Quá hạn</Badge>;
    case "DA_TRA_DU":
      return <Badge className="bg-green-500 hover:bg-green-600">Đã trả đủ</Badge>;
    case "HUY_BO":
      return <Badge variant="outline" className="text-gray-500 border-gray-500">Hủy bỏ</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default async function RentalsPage() {
  const rentals = await prisma.rentalOrder.findMany({
    include: {
      customer: true,
      costumeItems: {
        include: { costumeUnit: { include: { design: true } } },
      },
    },
    orderBy: { rentalTime: "desc" },
    take: 100, // Limit for demo
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Phiếu Thuê</h1>
          <p className="text-muted-foreground text-sm">
            Quản lý Check-out / Check-in và trạng thái thanh toán.
          </p>
        </div>
        <Link href="/rentals/create" passHref>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tạo phiếu thuê mới
          </Button>
        </Link>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã Phiếu</TableHead>
              <TableHead>Khách hàng</TableHead>
              <TableHead>Ngày Thuê</TableHead>
              <TableHead>Hẹn Trả</TableHead>
              <TableHead>SL Trang phục</TableHead>
              <TableHead>Thu tiền cọc</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Hành động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rentals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  Không có phiếu thuê nào.
                </TableCell>
              </TableRow>
            ) : (
              rentals.map((rental) => (
                <TableRow key={rental.id}>
                  <TableCell className="font-medium text-primary hover:underline cursor-pointer">
                    {rental.id}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{rental.customer.name}</div>
                    <div className="text-xs text-muted-foreground">{rental.customer.phone}</div>
                  </TableCell>
                  <TableCell>
                    {format(rental.rentalTime, "dd/MM/yyyy HH:mm")}
                  </TableCell>
                  <TableCell>
                    {format(rental.expectedReturn, "dd/MM/yyyy HH:mm")}
                  </TableCell>
                  <TableCell>{rental.costumeItems.length}</TableCell>
                  <TableCell>
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(Number(rental.depositAmount))}
                  </TableCell>
                  <TableCell>{getRentalStatusBadge(rental.status)}</TableCell>
                  <TableCell className="text-right">
                    {rental.status === "DANG_THUE" || rental.status === "QUA_HAN" ? (
                      <Link href={`/rentals/${rental.id}/return`}>
                        <Button variant="secondary" size="sm">Check-in (Trả)</Button>
                      </Link>
                    ) : (
                      <Button variant="ghost" size="sm">
                        Chi tiết
                      </Button>
                    )}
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
