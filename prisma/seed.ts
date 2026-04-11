import "dotenv/config";
import { TrangThaiTrangPhuc, TrangThaiPhieu, TrangThaiQuy, PhuongThucCoc } from "@prisma/client";
import { prisma } from "../src/lib/prisma";

async function main() {
  console.log("Bat dau huy du lieu cu...");
  
  // Dọn dẹp dữ liệu theo thứ tự (Tránh lỗi FK Constraint)
  await prisma.giaoDichCoc.deleteMany();
  await prisma.chiTietPhieuThue.deleteMany();
  await prisma.phieuThue.deleteMany();
  await prisma.trangPhuc.deleteMany();
  await prisma.mauTrangPhuc.deleteMany();
  await prisma.danhMuc.deleteMany();
  await prisma.khachHang.deleteMany();
  await prisma.nguoiDung.deleteMany();
  await prisma.tonKhoPhucKien.deleteMany();

  console.log("Dang khoi tao Danh Muc...");
  
  const danhMucTấc = await prisma.danhMuc.create({ data: { ten_danh_muc: "Áo Tấc" } });
  const danhMucNgũThân = await prisma.danhMuc.create({ data: { ten_danh_muc: "Ngũ Thân Lập Lĩnh" } });
  const danhMucNhatBinh = await prisma.danhMuc.create({ data: { ten_danh_muc: "Nhật Bình" } });

  console.log("Dang khoi tao Mau Trang Phuc...");

  const mauTacDo = await prisma.mauTrangPhuc.create({
    data: { id_danh_muc: danhMucTấc.id_danh_muc, ten_mau: "Áo Tấc Đỏ Mận Gấm Trơn", gia_thue_ngay: 250000, anh_dai_dien: null }
  });
  const mauNhatBinhVang = await prisma.mauTrangPhuc.create({
    data: { id_danh_muc: danhMucNhatBinh.id_danh_muc, ten_mau: "Nhật Bình Hoàng Bào Long Cung", gia_thue_ngay: 500000, anh_dai_dien: null }
  });
  const mauNguThanXanh = await prisma.mauTrangPhuc.create({
    data: { id_danh_muc: danhMucNgũThân.id_danh_muc, ten_mau: "Ngũ Thân Xanh Lam Ngọc", gia_thue_ngay: 300000, anh_dai_dien: null }
  });

  console.log("Dang khoi tao Kho Trang Phuc (UID)...");

  const trangPhucs = [
    { unique_id: "TP-742918-001", id_mau: mauTacDo.id_mau, kich_co: "M" },
    { unique_id: "TP-742918-002", id_mau: mauTacDo.id_mau, kich_co: "L" },
    { unique_id: "TP-881293-001", id_mau: mauNhatBinhVang.id_mau, kich_co: "FREESIZE" },
    { unique_id: "TP-552319-001", id_mau: mauNguThanXanh.id_mau, kich_co: "XL" },
    { unique_id: "TP-552319-002", id_mau: mauNguThanXanh.id_mau, kich_co: "S" },
  ];

  for (const tp of trangPhucs) {
    await prisma.trangPhuc.create({ data: { ...tp, trang_thai_hien_tai: TrangThaiTrangPhuc.AVAILABLE } });
  }

  console.log("Dang khoi tao Ton Kho Phuc Kien...");

  await prisma.tonKhoPhucKien.createMany({
    data: [
      { ten_phuc_kien: "Mấn Độ Vương", so_luong_kha_dung: 20, don_gia_boi_thuong: 150000 },
      { ten_phuc_kien: "Quạt Gỗ Xếp Khảm Trai", so_luong_kha_dung: 15, don_gia_boi_thuong: 300000 },
      { ten_phuc_kien: "Trâm Cài Tóc Phượng", so_luong_kha_dung: 10, don_gia_boi_thuong: 100000 },
      { ten_phuc_kien: "Kiềng Cổ Bạc Mã", so_luong_kha_dung: 5, don_gia_boi_thuong: 350000 },
      { ten_phuc_kien: "Gốc Tre Rồng Gậy Cầm Tay", so_luong_kha_dung: 2, don_gia_boi_thuong: 500000 },
    ]
  });

  console.log("Dang khoi tao Nhan Su & Khach Hang...");

  const leTan = await prisma.nguoiDung.create({ data: { id_nguoi_dung: 1, ho_va_ten: "Lễ Tân Cửa Hàng (MOCK)" } });
  
  const khachHang1 = await prisma.khachHang.create({
    data: { ho_va_ten: "Nguyễn Lê Văn Long", so_dien_thoai: "0901234567", ma_cccd_hash: "HASH_12345", diem_uy_tin: 100 }
  });
  
  const khachHang2 = await prisma.khachHang.create({
    data: { ho_va_ten: "Phạm Thị Lan Anh", so_dien_thoai: "0987654321", ma_cccd_hash: "HASH_98765", diem_uy_tin: 95 }
  });

  console.log("Dang tao Phieu Thue (Demo Data)...");

  // Đơn thuê đang hoạt động chờ trả
  await prisma.phieuThue.create({
    data: {
      ma_phieu: "PT-1712836200-001",
      id_khach: khachHang1.id_khach,
      id_le_tan: leTan.id_nguoi_dung,
      thoi_gian_tao: new Date(),
      hen_tra_du_kien: new Date(Date.now() + 86400000), // ngày mai
      trang_thai_phieu: TrangThaiPhieu.ACTIVE,
      tong_phi_dich_vu: 500000,
      chi_tiet_phieu_thues: {
         create: [
             { unique_id: "TP-881293-001", gia_thue_chot: 500000 }
         ]
      },
      giao_dich_cocs: {
         create: [
             { phuong_thuc_coc: PhuongThucCoc.VIETQR_DEPOSIT, so_tien_da_giu: 750000, trang_thai_quy: TrangThaiQuy.HOLDING, ma_chuan_chi: "MB-QR-TEST-001" }
         ]
      }
    }
  });
  await prisma.trangPhuc.update({
      where: { unique_id: "TP-881293-001" },
      data: { trang_thai_hien_tai: TrangThaiTrangPhuc.RENTED }
  });

  // Đơn thuê quá hạn
  await prisma.phieuThue.create({
    data: {
      ma_phieu: "PT-1709836100-002",
      id_khach: khachHang2.id_khach,
      id_le_tan: leTan.id_nguoi_dung,
      thoi_gian_tao: new Date(Date.now() - 172800000), // mượn 2 ngày trước
      hen_tra_du_kien: new Date(Date.now() - 86400000), // lẽ ra trả hôm qua
      trang_thai_phieu: TrangThaiPhieu.ACTIVE,
      tong_phi_dich_vu: 300000,
      chi_tiet_phieu_thues: {
         create: [
             { unique_id: "TP-552319-001", gia_thue_chot: 300000 }
         ]
      },
      giao_dich_cocs: {
         create: [
             { phuong_thuc_coc: PhuongThucCoc.EKYC_TRUST, so_tien_da_giu: 0, trang_thai_quy: TrangThaiQuy.HOLDING, ma_chuan_chi: "EKYC-FACE-002" }
         ]
      }
    }
  });
  await prisma.trangPhuc.update({
      where: { unique_id: "TP-552319-001" },
      data: { trang_thai_hien_tai: TrangThaiTrangPhuc.RENTED }
  });

  console.log("Hoan tat khoi tao Seed Data!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
