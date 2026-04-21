```mermaid
erDiagram
   %% ==========================================
   %% THỰC THỂ LƯU TRỮ VÀ QUẢN LÝ
   %% ==========================================
​
   VaiTro {
       INT maVaiTro PK "IDENTITY(1,1)"
       NVARCHAR loaiVaiTro "UNIQUE (LE_TAN, THU_KHO, QUAN_LY)"
       NVARCHAR moTa "500 chars"
       NVARCHAR quyen "MAX (JSON)"
   }
​
   NguoiDung {
       NVARCHAR maNguoiDung PK "20 chars"
       NVARCHAR tenDangNhap "50 chars, UNIQUE"
       NVARCHAR matKhauHash "255 chars"
       NVARCHAR hoTen "100 chars"
       INT maVaiTro FK
       BIT dangHoatDong
       DATETIME ngayTao
   }
​
   CauHinhGia {
       INT maCauHinh PK "IDENTITY(1,1)"
       DECIMAL giaThueCoBan "10,2"
       DECIMAL phiQuaHanMoiNgay "10,2"
       DECIMAL phiHuHongToiDa_Percent "5,2"
       DECIMAL tiLeDatCoc_Percent "5,2"
       BIT isActive
       DATETIME ngayCapNhat
       NVARCHAR maNguoiCapNhat FK "Audit NguoiDung"
   }
​
   %% ==========================================
   %% THỰC THỂ HÀNG HÓA - KHO
   %% ==========================================
​
   MauTrangPhuc {
       INT maMauTrangPhuc PK "IDENTITY(1,1)"
       NVARCHAR tenMau "100 chars"
       NVARCHAR loaiTrangPhuc "50 chars"
       NVARCHAR moTa "MAX"
       NVARCHAR urlHinhAnhMau "500 chars"
       DECIMAL giaThueMacDinh "10,2"
       BIT dangHoatDong
       DATETIME ngayTao
       DATETIME ngayCapNhat
       NVARCHAR maNguoiCapNhat FK "Audit NguoiDung"
   }
​
   TrangPhuc {
       NVARCHAR maTrangPhuc PK "50 chars"
       INT maMauTrangPhuc FK
       NVARCHAR kichCo "20 chars"
       NVARCHAR mauSac "50 chars"
       NVARCHAR trangThai "50 chars, CHK: SAN_SANG, DANG_THUE, vv.."
       DATETIME ngayCapNhatTrangThai
       NVARCHAR maNguoiCapNhatTrangThai FK "Audit NguoiDung"
       DATETIME ngayTao
       DATETIME ngayCapNhat
   }
​
   PhuKien {
       INT maPhuKien PK "IDENTITY(1,1)"
       NVARCHAR tenPhuKien "100 chars"
       DECIMAL giaTriCoBan "10,2"
       INT soLuongTonKho
       BIT dangHoatDong
   }
​
   LichSuBaoTri {
       INT maLichSuBaoTri PK "IDENTITY(1,1)"
       NVARCHAR maTrangPhuc FK
       DATETIME ngayBaoTri
       NVARCHAR loaiLoi "100 chars"
       DECIMAL chiPhiBaoTri "10,2"
       DATETIME ngayHoanTraDuKien
       DATETIME ngayHoanTraThucTe
       NVARCHAR maNhanVienGhiNhan FK "Audit NguoiDung"
       NVARCHAR moTaChiTiet "MAX"
       DATETIME ngayTao
   }
​
   %% ==========================================
   %% THỰC THỂ KHÁCH HÀNG VÀ GIAO DỊCH
   %% ==========================================
​
   KhachHang {
       INT maKhachHang PK "IDENTITY(1,1)"
       NVARCHAR hoTen "100 chars"
       NVARCHAR soDienThoai "20 chars, UNIQUE"
       NVARCHAR soCCCD "20 chars"
       NVARCHAR diaChi "MAX"
       NVARCHAR email "100 chars"
       DATETIME ngayTao
       DATETIME ngayCapNhat
   }
​
   PhieuThue {
       NVARCHAR maPhieuThue PK "50 chars"
       INT maKhachHang FK
       NVARCHAR maNhanVienChoThue FK
       DATETIME ngayChoThue
       DATETIME hanTraDuKien
       DATETIME ngayTraThucTe
       DECIMAL soTienCocBanDau "12,2"
       DECIMAL tongTienThue "12,2"
       DECIMAL phiQuaHan "12,2"
       DECIMAL phiHuHong "12,2"
       DECIMAL tongThanhToan "12,2"
       DECIMAL soTienHoanLai "12,2"
       NVARCHAR trangThai "50 chars, CHK: DANG_THUE, HOAN_TAT, vv.."
       NVARCHAR ghiChu "MAX"
       DATETIME ngayTao
       DATETIME ngayCapNhat
       NVARCHAR maNhanVienXuLyTraCuoi FK "Audit NguoiDung"
   }
​
   ChiTietPhieuThue {
       INT maChiTiet PK "IDENTITY(1,1)"
       NVARCHAR maPhieuThue FK
       NVARCHAR maTrangPhuc FK
       DECIMAL giaThueThoiDiem "10,2"
       DECIMAL phiHuHongThucTe "10,2"
       NVARCHAR ghiChuTinhTrangTra "MAX"
       BIT daTra
       DATETIME ngayTra
       NVARCHAR maNhanVienXacNhanTra FK "Audit NguoiDung"
   }
​
   ChiTietPhuKien {
       INT maChiTietPhuKien PK "IDENTITY(1,1)"
       INT maChiTiet FK
       INT maPhuKien FK
       INT soLuong
       NVARCHAR tinhTrang "100 chars"
       BIT daHoan
   }
​
   TheChap {
       INT maTheChap PK "IDENTITY(1,1)"
       NVARCHAR maPhieuThue FK "UNIQUE"
       NVARCHAR loai "50 chars, CHK: TIEN_MAT, CCCD, KHAC"
       DECIMAL soTienMat "12,2"
       NVARCHAR soCCCD_HoChieu "50 chars"
       NVARCHAR urlAnhTheChap "500 chars"
       NVARCHAR maNhanVienNhanThe FK "Audit NguoiDung"
       DATETIME ngayNhanThe
       NVARCHAR ghiChuTinhTrangThe "MAX"
       BIT daHoanCoc
       NVARCHAR maNhanVienHoanCoc FK "Audit NguoiDung"
       DATETIME ngayHoanCoc
   }
​
   %% ==========================================
   %% LIÊN KẾT (RELATIONSHIPS)
   %% (Các liên kết Audit Log được ẩn để biểu đồ dễ đọc hơn)
   %% ==========================================
​
   VaiTro ||--o{ NguoiDung : "thuộc"
   NguoiDung ||--o{ CauHinhGia : "thiết lập"
   
   MauTrangPhuc ||--o{ TrangPhuc : "chứa"
   TrangPhuc ||--o{ LichSuBaoTri : "có"
​
   KhachHang ||--o{ PhieuThue : "thực hiện"
   NguoiDung ||--o{ PhieuThue : "lập phiếu (maNhanVienChoThue)"
   
   PhieuThue ||--|{ ChiTietPhieuThue : "chứa"
   TrangPhuc ||--o{ ChiTietPhieuThue : "được thuê trong"
   
   ChiTietPhieuThue ||--o{ ChiTietPhuKien : "kèm theo"
   PhuKien ||--o{ ChiTietPhuKien : "là"
   
   PhieuThue ||--o| TheChap : "có"
​
```



### 2.2. Chiến lược Audit Log (Tracking dấu vết)
Tất cả các hành động nhạy cảm đều có cột **Foreign Key** trỏ tới `maNguoiDung` để truy vết ai là người thực hiện, nhưng các liên kết này cố tình **bị ẩn** trên biểu đồ Mermaid phía trên để tránh việc mọi hình vẽ đổ xô màng nhện về bảng "NguoiDung".
Các cột bao gồm:
- **CauHinhGia / MauTrangPhuc**: `maNguoiCapNhat`
- **TrangPhuc**: `maNguoiCapNhatTrangThai`
- **PhieuThue**: `maNhanVienXuLyTraCuoi`
- **ChiTietPhieuThue**: `maNhanVienXacNhanTra`
- **TheChap**: `maNhanVienNhanThe`, `maNhanVienHoanCoc`
- **LichSuBaoTri**: `maNhanVienGhiNhan`

### 2.3. Quy tắc Ràng buộc Toàn vẹn (Constraints Key)
- `PhieuThue(maPhieuThue)` liên kết 1-1 với `TheChap(maPhieuThue)`, do đó trong bảng `TheChap` cột `maPhieuThue` phải được set constraint `UNIQUE` ngoại trừ là FK.
- Kiểu `DECIMAL`: Các trường tiền tệ mang kích thước tối đa là `DECIMAL(12,2)` (Lên tới tỷ lệ hàng chục Tỷ Đồng) và các trường tham số phần trăm là `DECIMAL(5,2)` để lưu các mốc `.5%`.
- Xóa mềm (Soft Delete): Thể hiện thông qua các cột `dangHoatDong BIT` cho người dùng, màu trang phục, phụ kiện hay `isActive BIT` cho cấu hình.

