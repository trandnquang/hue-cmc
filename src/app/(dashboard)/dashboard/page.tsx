import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { TrangThaiPhieu, TrangThaiTrangPhuc } from "@prisma/client";

export const metadata = {
  title: "Dashboard | Quản lý Cổ phục Huế",
};

export default async function DashboardPage() {
  const session = await auth();

  // Thống kê KPIs (Mapped with strict Data Dictionary Phase 1 constraints)
  const [activeRentals, overdueRentals, maintenanceUnits, todayRevenueRaw] = await Promise.all([
    // Đang thuê / Cầm cọc
    prisma.phieuThue.count({ where: { trang_thai_phieu: { in: [TrangThaiPhieu.ACTIVE, TrangThaiPhieu.DEPOSIT_PENDING] } } }),
    
    // Quá hạn: Active/SettlementPending nhưng thời gian trả thực < hẹn trả
    prisma.phieuThue.count({ 
        where: { 
            trang_thai_phieu: { in: [TrangThaiPhieu.ACTIVE, TrangThaiPhieu.SETTLEMENT_PENDING] },
            hen_tra_du_kien: { lt: new Date() }
        } 
    }),
    
    // Tổng số lượng y phục vắng mặt ở cửa hàng do bảo trì
    prisma.trangPhuc.count({
      where: {
        trang_thai_hien_tai: { in: [TrangThaiTrangPhuc.IN_INSPECTION, TrangThaiTrangPhuc.WASHING, TrangThaiTrangPhuc.REPAIRING] },
      },
    }),
    
    // Doanh thu tạm tính hôm nay
    prisma.phieuThue.aggregate({
      _sum: { tong_phi_dich_vu: true }, 
      where: {
        trang_thai_phieu: TrangThaiPhieu.COMPLETED,
        thoi_gian_tra_thuc: {
           gte: new Date(new Date().setHours(0,0,0,0))
        }
      }
    })
  ]);

  const todayRevenue = todayRevenueRaw._sum.tong_phi_dich_vu || 0;

  // Dữ liệu Chart mẫu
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
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tổng quan Hệ Thống</h1>
        <p className="text-muted-foreground mt-2">
          Chào mừng trở lại, <b>{session?.user?.name}</b>. Định danh: <span className="text-primary font-medium">{session?.user?.role}</span>.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6 hover:shadow-lg transition-all border-l-4 border-l-primary">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Phiếu Đang Xử Lý</div>
          <div className="text-2xl font-bold mt-2">{activeRentals}</div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6 hover:shadow-lg transition-all border-l-4 border-l-destructive">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Phiếu Quá Hạn</div>
          <div className="text-2xl font-bold mt-2 text-destructive">{overdueRentals}</div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6 hover:shadow-lg transition-all border-l-4 border-l-secondary">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">Ước Tính Doanh Thu (Hôm nay)</div>
          <div className="text-2xl font-bold mt-2 text-secondary-foreground">
             {new Intl.NumberFormat("vi-VN").format(Number(todayRevenue))}đ
          </div>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6 hover:shadow-lg transition-all border-l-4 border-l-orange-500">
          <div className="font-semibold tracking-tight text-sm text-muted-foreground">SP Đang Xử Lý Rủi Ro</div>
          <div className="text-2xl font-bold mt-2 text-orange-600">{maintenanceUnits}</div>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="rounded-xl border bg-card text-card-foreground shadow col-span-4 p-6 min-h-[300px]">
          <div className="font-semibold mb-6 flex items-center">
            <span className="w-2 h-2 rounded-full bg-primary mr-2"></span>
            Lưu lượng vòng xoay tiền tệ (Tuần)
          </div>
          <RevenueChart data={chartData} />
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow col-span-3 p-6 min-h-[300px]">
           <div className="font-semibold mb-4">Nhật Ký Dòng Thời Gian Hệ Thống</div>
           <div className="space-y-5">
              <div className="text-sm border-l-2 border-primary pl-4 relative before:absolute before:w-2 before:h-2 before:bg-primary before:rounded-full before:-left-[5px] before:top-1.5">
                 <p className="font-medium">PT-260411-001</p>
                 <p className="text-muted-foreground">Bắt đầu quét mã Check-out. Máy quét chờ tương tác.</p>
              </div>
              <div className="text-sm border-l-2 border-green-500 pl-4 relative before:absolute before:w-2 before:h-2 before:bg-green-500 before:rounded-full before:-left-[5px] before:top-1.5">
                 <p className="font-medium">VietQR Payload</p>
                 <p className="text-muted-foreground">Webhook ghi nhận Escrow đặt cọc thành công 5,000,000đ từ SePay.</p>
              </div>
              <div className="text-sm border-l-2 border-destructive pl-4 relative before:absolute before:w-2 before:h-2 before:bg-destructive before:rounded-full before:-left-[5px] before:top-1.5">
                 <p className="font-medium">PT-260410-098</p>
                 <p className="text-muted-foreground">Cảnh báo chậm trễ: Quá hạn 2 ngày chưa trả!</p>
              </div>
              <div className="text-sm border-l-2 border-orange-500 pl-4 relative before:absolute before:w-2 before:h-2 before:bg-orange-500 before:rounded-full before:-left-[5px] before:top-1.5">
                 <p className="font-medium">AT-NU-0009</p>
                 <p className="text-muted-foreground">Di chuyển rớt kho (IN_INSPECTION) do rách vạt áo.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
