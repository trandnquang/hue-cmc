import { prisma } from "@/lib/prisma";
import { ReturnRentalForm } from "./_components/return-rental-form";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Xử Lý Trả Đồ (Check-in) | Cổ Phục Huế",
};

export default async function ReturnRentalPage({
  params,
}: {
  params: { id: string };
}) {
  const order = await prisma.rentalOrder.findUnique({
    where: { id: params.id },
    include: {
      customer: true,
      deposit: true,
      costumeItems: {
        include: {
          costumeUnit: {
            include: { design: true },
          },
        },
      },
    },
  });

  if (!order) {
    notFound();
  }

  // Lấy danh sách phụ kiện (nếu cần thiết cho UI)
  const accessories = await prisma.accessory.findMany();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Xử lý Trả Trang Phục</h1>
        <p className="text-muted-foreground text-sm">
          Kiểm tra tình trạng, đối soát tiền cọc, và thu phụ phí (nếu có) cho mã phiếu <b>{order.id}</b>.
        </p>
      </div>

      <ReturnRentalForm order={order as any} systemAccessories={accessories} />
    </div>
  );
}
