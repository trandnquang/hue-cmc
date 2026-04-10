import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { RentalStatus, CostumeStatus } from "@prisma/client";

export const metadata = {
  title: "Dashboard | Quản lý Cổ phục Huế",
};

export default async function DashboardPage() {
  const session = await auth();

  // Thống kê KPIs
  const [activeRentals, overdueRentals, maintenanceUnits, todayRevenueRaw] = await Promise.all([
    prisma.rentalOrder.count({ where: { status: RentalStatus.DANG_THUE } }),
    prisma.rentalOrder.count({ where: { status: RentalStatus.QUA_HAN } }),
    prisma.costumeUnit.count({
      where: {
        status: { in: [CostumeStatus.DANG_SUA, CostumeStatus.DANG_GIAT, CostumeStatus.HU_HONG] },
      },
    }),
    
    // Simple today's revenue (Actual returning + totalRentalFee) for demo
    prisma.rentalOrder.aggregate({
      _sum: { totalRentalFee: true },
      where: {
        status: RentalStatus.DA_TRA_DU,
        actualReturn: {
           gte: new Date(new Date().setHours(0,0,0,0))
        }
      }
    })
  ]);

  const todayRevenue = todayRevenueRaw._sum.totalRentalFee || 0;

  // Dữ liệu Chart mẫu (thay thế bằng query groupBy thực tế trong production)
  const chartData = [
    { date: "T2", total: 1500000 },
    { date: "T3", total: 2300000 },
    { date: "T4", total: 1800000 },
    { date: "T5", total: 3200000 },
    { date: "T6", total: 4500000 },
    { date: "T7", total: 8900000 },
    { date: "CN", total: 10200000 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tổng quan</h1>
        <p className="text-muted-foreground mt-2">
          Chào mừng trở lại, <b>{session?.user?.name}</b>. Vai trò: <span className="text-primary font-medium">{session?.user?.role}</span>.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Phiếu Đang Thuê</div>
          <div className="text-2xl font-bold mt-2">{activeRentals}</div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6 border-destructive/20">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Phiếu Quá Hạn</div>
          <div className="text-2xl font-bold mt-2 text-destructive">{overdueRentals}</div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Doanh Thu Hôm Nay (Quyết toán)</div>
          <div className="text-2xl font-bold mt-2 text-primary">
             {new Intl.NumberFormat("vi-VN").format(Number(todayRevenue))}đ
          </div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Trang Phục Bất Thường</div>
          <div className="text-2xl font-bold mt-2 text-orange-500">{maintenanceUnits}</div>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="rounded-xl border bg-card text-card-foreground shadow col-span-4 p-6 min-h-[300px]">
          <div className="font-semibold mb-6">Thống kê doanh thu 7 ngày (Demo)</div>
          <RevenueChart data={chartData} />
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow col-span-3 p-6 min-h-[300px]">
           <div className="font-semibold mb-4">Hoạt động gần đây</div>
           <div className="space-y-4">
              <div className="text-sm border-l-2 border-primary pl-3">
                 <p className="font-medium">PT-0003</p>
                 <p className="text-muted-foreground">Vừa tạo phiếu thuê mới (Khách: Lê Thị Thanh Tâm)</p>
              </div>
              <div className="text-sm border-l-2 border-green-500 pl-3">
                 <p className="font-medium">PT-0006</p>
                 <p className="text-muted-foreground">Đã trả đồ thành công, thu thêm 80k tiền rách</p>
              </div>
              <div className="text-sm border-l-2 border-destructive pl-3">
                 <p className="font-medium">PT-0005</p>
                 <p className="text-muted-foreground">Quá hạn 2 ngày chưa trả!</p>
              </div>
              <div className="text-sm border-l-2 border-orange-500 pl-3">
                 <p className="font-medium">TP-0009</p>
                 <p className="text-muted-foreground">Nhập kho bảo trì do rách vạt áo</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
