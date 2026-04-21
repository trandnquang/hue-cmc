-- ==========================================
-- SCRIPT TẠO CƠ SỞ DỮ LIỆU QLCP (SQL SERVER)
-- ==========================================
​
-- Xóa các bảng cũ trước khi tạo lại (nếu cần thiết, theo thứ tự ngược lại để tránh lỗi FK)
/*
DROP TABLE IF EXISTS TheChap;
DROP TABLE IF EXISTS ChiTietPhuKien;
DROP TABLE IF EXISTS ChiTietPhieuThue;
DROP TABLE IF EXISTS PhieuThue;
DROP TABLE IF EXISTS KhachHang;
DROP TABLE IF EXISTS LichSuBaoTri;
DROP TABLE IF EXISTS PhuKien;
DROP TABLE IF EXISTS TrangPhuc;
DROP TABLE IF EXISTS MauTrangPhuc;
DROP TABLE IF EXISTS CauHinhGia;
DROP TABLE IF EXISTS NguoiDung;
DROP TABLE IF EXISTS VaiTro;
*/
​
-- ==========================================
-- 1. VaiTrò
-- ==========================================
CREATE TABLE VaiTro (
   maVaiTro INT IDENTITY(1,1) PRIMARY KEY,
   loaiVaiTro NVARCHAR(50) NOT NULL UNIQUE
       CHECK (loaiVaiTro IN ('LE_TAN', 'THU_KHO', 'QUAN_LY')),
   moTa NVARCHAR(500),
   quyen NVARCHAR(MAX) -- Cấu trúc lưu chuỗi JSON phân quyền
);
​
-- ==========================================
-- 2. NguoiDung
-- ==========================================
CREATE TABLE NguoiDung (
   maNguoiDung NVARCHAR(20) PRIMARY KEY,
   tenDangNhap NVARCHAR(50) NOT NULL UNIQUE,
   matKhauHash NVARCHAR(255) NOT NULL,
   hoTen NVARCHAR(100) NOT NULL,
   maVaiTro INT NOT NULL,
   dangHoatDong BIT DEFAULT 1,
   ngayTao DATETIME DEFAULT GETDATE(),
   
   CONSTRAINT FK_NguoiDung_VaiTro FOREIGN KEY (maVaiTro)
       REFERENCES VaiTro(maVaiTro)
);
​
-- ==========================================
-- 3. CauHinhGia
-- ==========================================
CREATE TABLE CauHinhGia (
   maCauHinh INT IDENTITY(1,1) PRIMARY KEY,
   giaThueCoBan DECIMAL(10,2) NOT NULL,
   phiQuaHanMoiNgay DECIMAL(10,2) NOT NULL,
   phiHuHongToiDa_Percent DECIMAL(5,2) NOT NULL,
   tiLeDatCoc_Percent DECIMAL(5,2) NOT NULL,
   isActive BIT DEFAULT 1,
   ngayCapNhat DATETIME DEFAULT GETDATE(),
   maNguoiCapNhat NVARCHAR(20),
   
   CONSTRAINT FK_CauHinhGia_NguoiDung FOREIGN KEY (maNguoiCapNhat)
       REFERENCES NguoiDung(maNguoiDung)
);
​
-- ==========================================
-- 4. MauTrangPhuc
-- ==========================================
CREATE TABLE MauTrangPhuc (
   maMauTrangPhuc INT IDENTITY(1,1) PRIMARY KEY,
   tenMau NVARCHAR(100) NOT NULL,
   loaiTrangPhuc NVARCHAR(50),
   moTa NVARCHAR(MAX),
   urlHinhAnhMau NVARCHAR(500),
   giaThueMacDinh DECIMAL(10,2) NOT NULL,
   dangHoatDong BIT DEFAULT 1,
   ngayTao DATETIME DEFAULT GETDATE(),
   ngayCapNhat DATETIME DEFAULT GETDATE(),
   maNguoiCapNhat NVARCHAR(20),
​
   CONSTRAINT FK_MauTrangPhuc_NguoiDung FOREIGN KEY (maNguoiCapNhat)
       REFERENCES NguoiDung(maNguoiDung)
);
​
-- ==========================================
-- 5. TrangPhuc
-- ==========================================
CREATE TABLE TrangPhuc (
   maTrangPhuc NVARCHAR(50) PRIMARY KEY,
   maMauTrangPhuc INT NOT NULL,
   kichCo NVARCHAR(20),
   mauSac NVARCHAR(50),
   trangThai NVARCHAR(50) NOT NULL DEFAULT 'SAN_SANG'
       CHECK (trangThai IN ('SAN_SANG', 'DANG_THUE', 'CHO_KIEM_DINH', 'DANG_GIAT', 'DANG_SUA')),
   ngayCapNhatTrangThai DATETIME DEFAULT GETDATE(),
   maNguoiCapNhatTrangThai NVARCHAR(20),
   ngayTao DATETIME DEFAULT GETDATE(),
   ngayCapNhat DATETIME DEFAULT GETDATE(),
​
   CONSTRAINT FK_TrangPhuc_MauTrangPhuc FOREIGN KEY (maMauTrangPhuc)
       REFERENCES MauTrangPhuc(maMauTrangPhuc),
   CONSTRAINT FK_TrangPhuc_NguoiCapNhatTrangThai FOREIGN KEY (maNguoiCapNhatTrangThai)
       REFERENCES NguoiDung(maNguoiDung)
);
​
-- ==========================================
-- 6. PhuKien
-- ==========================================
CREATE TABLE PhuKien (
   maPhuKien INT IDENTITY(1,1) PRIMARY KEY,
   tenPhuKien NVARCHAR(100) NOT NULL,
   giaTriCoBan DECIMAL(10,2) NOT NULL,
   soLuongTonKho INT NOT NULL DEFAULT 0,
   dangHoatDong BIT DEFAULT 1
);
​
-- ==========================================
-- 7. LichSuBaoTri
-- ==========================================
CREATE TABLE LichSuBaoTri (
   maLichSuBaoTri INT IDENTITY(1,1) PRIMARY KEY,
   maTrangPhuc NVARCHAR(50) NOT NULL,
   ngayBaoTri DATETIME,
   loaiLoi NVARCHAR(100),
   chiPhiBaoTri DECIMAL(10,2) DEFAULT 0,
   ngayHoanTraDuKien DATETIME,
   ngayHoanTraThucTe DATETIME,
   maNhanVienGhiNhan NVARCHAR(20),
   moTaChiTiet NVARCHAR(MAX),
   ngayTao DATETIME DEFAULT GETDATE(),
​
   CONSTRAINT FK_LichSuBaoTri_TrangPhuc FOREIGN KEY (maTrangPhuc)
       REFERENCES TrangPhuc(maTrangPhuc),
   CONSTRAINT FK_LichSuBaoTri_NguoiDung FOREIGN KEY (maNhanVienGhiNhan)
       REFERENCES NguoiDung(maNguoiDung)
);
​
-- ==========================================
-- 8. KhachHang
-- ==========================================
CREATE TABLE KhachHang (
   maKhachHang INT IDENTITY(1,1) PRIMARY KEY,
   hoTen NVARCHAR(100) NOT NULL,
   soDienThoai NVARCHAR(20) UNIQUE NOT NULL,
   soCCCD NVARCHAR(20),
   diaChi NVARCHAR(MAX),
   email NVARCHAR(100),
   ngayTao DATETIME DEFAULT GETDATE(),
   ngayCapNhat DATETIME DEFAULT GETDATE()
);
​
-- ==========================================
-- 9. PhieuThue
-- ==========================================
CREATE TABLE PhieuThue (
   maPhieuThue NVARCHAR(50) PRIMARY KEY,
   maKhachHang INT NOT NULL,
   maNhanVienChoThue NVARCHAR(20) NOT NULL,
   ngayChoThue DATETIME DEFAULT GETDATE(),
   hanTraDuKien DATETIME NOT NULL,
   ngayTraThucTe DATETIME,
   soTienCocBanDau DECIMAL(12,2) DEFAULT 0,
   tongTienThue DECIMAL(12,2) DEFAULT 0,
   phiQuaHan DECIMAL(12,2) DEFAULT 0,
   phiHuHong DECIMAL(12,2) DEFAULT 0,
   tongThanhToan DECIMAL(12,2) DEFAULT 0,
   soTienHoanLai DECIMAL(12,2) DEFAULT 0,
   trangThai NVARCHAR(50) NOT NULL DEFAULT 'DANG_THUE'
       CHECK (trangThai IN ('DANG_THUE', 'CHO_KIEM_DINH', 'HOAN_TAT', 'QUA_HAN')),
   ghiChu NVARCHAR(MAX),
   ngayTao DATETIME DEFAULT GETDATE(),
   ngayCapNhat DATETIME DEFAULT GETDATE(),
   maNhanVienXuLyTraCuoi NVARCHAR(20),
​
   CONSTRAINT FK_PhieuThue_KhachHang FOREIGN KEY (maKhachHang)
       REFERENCES KhachHang(maKhachHang),
   CONSTRAINT FK_PhieuThue_NhanVienChoThue FOREIGN KEY (maNhanVienChoThue)
       REFERENCES NguoiDung(maNguoiDung),
   CONSTRAINT FK_PhieuThue_NhanVienXuLyTraCuoi FOREIGN KEY (maNhanVienXuLyTraCuoi)
       REFERENCES NguoiDung(maNguoiDung)
);
​
-- ==========================================
-- 10. ChiTietPhieuThue
-- ==========================================
CREATE TABLE ChiTietPhieuThue (
   maChiTiet INT IDENTITY(1,1) PRIMARY KEY,
   maPhieuThue NVARCHAR(50) NOT NULL,
   maTrangPhuc NVARCHAR(50) NOT NULL,
   giaThueThoiDiem DECIMAL(10,2) NOT NULL,
   phiHuHongThucTe DECIMAL(10,2) DEFAULT 0,
   ghiChuTinhTrangTra NVARCHAR(MAX),
   daTra BIT DEFAULT 0,
   ngayTra DATETIME,
   maNhanVienXacNhanTra NVARCHAR(20),
​
   CONSTRAINT FK_CTPT_PhieuThue FOREIGN KEY (maPhieuThue)
       REFERENCES PhieuThue(maPhieuThue),
   CONSTRAINT FK_CTPT_TrangPhuc FOREIGN KEY (maTrangPhuc)
       REFERENCES TrangPhuc(maTrangPhuc),
   CONSTRAINT FK_CTPT_NhanVienXacNhanTra FOREIGN KEY (maNhanVienXacNhanTra)
       REFERENCES NguoiDung(maNguoiDung)
);
​
-- ==========================================
-- 11. ChiTietPhuKien
-- ==========================================
CREATE TABLE ChiTietPhuKien (
   maChiTietPhuKien INT IDENTITY(1,1) PRIMARY KEY,
   maChiTiet INT NOT NULL,
   maPhuKien INT NOT NULL,
   soLuong INT NOT NULL DEFAULT 1,
   tinhTrang NVARCHAR(100),
   daHoan BIT DEFAULT 0,
​
   CONSTRAINT FK_CTPK_ChiTietPhieuThue FOREIGN KEY (maChiTiet)
       REFERENCES ChiTietPhieuThue(maChiTiet),
   CONSTRAINT FK_CTPK_PhuKien FOREIGN KEY (maPhuKien)
       REFERENCES PhuKien(maPhuKien)
);
​
-- ==========================================
-- 12. TheChap
-- ==========================================
CREATE TABLE TheChap (
   maTheChap INT IDENTITY(1,1) PRIMARY KEY,
   maPhieuThue NVARCHAR(50) NOT NULL UNIQUE,
   loai NVARCHAR(50) NOT NULL
       CHECK (loai IN ('TIEN_MAT', 'CCCD', 'KHAC')),
   soTienMat DECIMAL(12,2) DEFAULT 0,
   soCCCD_HoChieu NVARCHAR(50),
   urlAnhTheChap NVARCHAR(500),
   maNhanVienNhanThe NVARCHAR(20),
   ngayNhanThe DATETIME DEFAULT GETDATE(),
   ghiChuTinhTrangThe NVARCHAR(MAX),
   daHoanCoc BIT DEFAULT 0,
   maNhanVienHoanCoc NVARCHAR(20),
   ngayHoanCoc DATETIME,
​
   CONSTRAINT FK_TheChap_PhieuThue FOREIGN KEY (maPhieuThue)
       REFERENCES PhieuThue(maPhieuThue),
   CONSTRAINT FK_TheChap_NhanVienNhanThe FOREIGN KEY (maNhanVienNhanThe)
       REFERENCES NguoiDung(maNguoiDung),
   CONSTRAINT FK_TheChap_NhanVienHoanCoc FOREIGN KEY (maNhanVienHoanCoc)
       REFERENCES NguoiDung(maNguoiDung)
);
​
​

