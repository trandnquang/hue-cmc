import { prisma } from "@/lib/prisma";
import { CreateRentalForm } from "./_components/create-rental-form";

export const metadata = {
  title: "Tạo Phiếu Thuê Mới | Cổ Phục Huế",
};

export default async function CreateRentalPage() {
  const [customers, accessories] = await Promise.all([
    prisma.customer.findMany({ select: { id: true, name: true, phone: true } }),
    prisma.accessory.findMany(),
  ]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Tạo Phiếu Thuê (Check-out)</h1>
        <p className="text-muted-foreground text-sm">
          Thêm thông tin khách hàng, số lượng trang phục và lưu trữ CCCD.
        </p>
      </div>

      <CreateRentalForm customers={customers} accessories={accessories} />
    </div>
  );
}
