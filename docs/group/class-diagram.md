```mermaid

classDiagram
   direction TB
​
   %% NHÓM 1: NGƯỜI DÙNG & PHÂN QUYỀN
   class VaiTro {
       +int maVaiTro (PK)
       +VaiTroEnum loaiVaiTro
       +string moTa
       +string[] quyen
   }
​
   class NguoiDung {
       +string maNguoiDung (PK)
       +string tenDangNhap
       +string matKhauHash
       +string hoTen
       +int maVaiTro (FK)
       +boolean dangHoatDong
       +datetime ngayTao
       +dangNhap()
       +dangXuat()
       +doiMatKhau()
   }
​
   %% NHÓM 2: CẤU HÌNH & GIÁ
   class CauHinhGia {
       +int maCauHinh (PK)
       +decimal giaThueCoBan
       +decimal phiQuaHanMoiNgay
       +decimal phiHuHongToiDa_Percent
       +decimal tiLeDatCoc_Percent
       +boolean isActive
       +datetime ngayCapNhat
       +string maNguoiCapNhat (FK)
       +layCauHinhHienTai()
       +capNhatCauHinh()
   }
​
   %% NHÓM 3: SẢN PHẨM & KHO
   class MauTrangPhuc {
       +int maMauTrangPhuc (PK)
       +string tenMau
       +string loaiTrangPhuc
       +string moTa
       +string urlHinhAnhMau
       +decimal giaThueMacDinh
       +boolean dangHoatDong
       +datetime ngayTao
       +datetime ngayCapNhat
       +string maNguoiCapNhat (FK)
       +themDonVi()
       +anMau()
   }
​
   class TrangPhuc {
       +string maTrangPhuc (PK - Unique ID)
       +int maMauTrangPhuc (FK)
       +string kichCo
       +string mauSac
       +TrangThaiDonVi trangThai
       +datetime ngayCapNhatTrangThai
       +string maNguoiCapNhatTrangThai (FK)
       +datetime ngayTao
       +datetime ngayCapNhat
       +capNhatTrangThai()
       +kiemTraSanSang()
       +layLichSuVongDoi()
   }
​
   class PhuKien {
       +int maPhuKien (PK)
       +string tenPhuKien
       +decimal giaTriCoBan
       +int soLuongTonKho
       +boolean dangHoatDong
   }
​
   %% NHÓM 4: KHÁCH HÀNG
   class KhachHang {
       +int maKhachHang (PK)
       +string hoTen
       +string soDienThoai
       +string soCCCD
       +HangThanhVien hangThanhVien
       +int soLanThue
       +string diaChi
       +string email
       +datetime ngayTao
       +datetime ngayCapNhat
       +layLichSuThue()
   }
​
   %% NHÓM 5: NGHIỆP VỤ THUÊ TRẢ
   class PhieuThue {
       +string maPhieuThue (PK)
       +int maKhachHang (FK)
       +string maNhanVienChoThue (FK)
       +datetime ngayChoThue
       +datetime hanTraDuKien
       +datetime ngayTraThucTe
       +decimal soTienCocBanDau
       +decimal tongTienThue
       +decimal phiQuaHan
       +decimal phiHuHong
       +decimal tongThanhToan
       +decimal soTienHoanLai
       +TrangThaiPhieu trangThai
       +string ghiChu
       +datetime ngayTao
       +datetime ngayCapNhat
       +string maNhanVienXuLyTraCuoi (FK)
       +tinhTienThue()
       +tinhPhiQuaHan()
       +tatToanHoaDon()
       +taoBienNhan()
   }
​
   class ChiTietPhieuThue {
       +int maChiTiet (PK)
       +string maPhieuThue (FK)
       +string maTrangPhuc (FK)
       +decimal giaThueThoiDiem
       +decimal phiHuHongThucTe
       +string ghiChuTinhTrangTra
       +boolean daTra
       +datetime ngayTra
       +string maNhanVienXacNhanTra (FK)
       +xacNhanTra()
   }
​
   class ChiTietPhuKien {
       +int maChiTietPhuKien (PK)
       +int maChiTiet (FK)
       +int maPhuKien (FK)
       +int soLuong
       +string tinhTrang
       +boolean daHoan
   }
​
   class TheChap {
       +int maTheChap (PK)
       +string maPhieuThue (FK)
       +LoaiTheChap loai
       +decimal soTienMat
       +string soCCCD_HoChieu
       +string urlAnhTheChap
       +string maNhanVienNhanThe (FK)
       +datetime ngayNhanThe
       +string ghiChuTinhTrangThe
       +boolean daHoanCoc
       +string maNhanVienHoanCoc (FK)
       +datetime ngayHoanCoc
       +hoanCoc()
   }
​
   %% NHÓM 6: BẢO TRÌ
   class LichSuBaoTri {
       +int maLichSuBaoTri (PK)
       +string maTrangPhuc (FK)
       +datetime ngayBaoTri
       +string loaiLoi
       +decimal chiPhiBaoTri
       +datetime ngayHoanTraDuKien
       +datetime ngayHoanTraThucTe
       +string maNhanVienGhiNhan (FK)
       +string moTaChiTiet
       +datetime ngayTao
       +xacNhanSuaXong()
   }
​
   %% ENUMS
   class VaiTroEnum {
       <<enumeration>>
       LE_TAN
       THU_KHO
       QUAN_LY
   }
​
   class TrangThaiDonVi {
       <<enumeration>>
       SAN_SANG
       DANG_THUE
       CHO_KIEM_DINH
       DANG_GIAT
       DANG_SUA
   }
​
   class TrangThaiPhieu {
       <<enumeration>>
       DANG_THUE
       CHO_KIEM_DINH
       HOAN_TAT
       QUA_HAN
   }
​
   class LoaiTheChap {
       <<enumeration>>
       TIEN_MAT
       CCCD
       KHAC
   }
​
   class HangThanhVien {
       <<enumeration>>
       VANG_LAI
       THAN_THIET
       VIP
   }
​
   %% RELATIONSHIPS
   NguoiDung "*" --> "1" VaiTro : thuoc
   CauHinhGia "1" --> "*" NguoiDung : cap nhat
   MauTrangPhuc "1" *-- "*" TrangPhuc : chua
   KhachHang "1" --> "*" PhieuThue : thuc hien
   NguoiDung "1" --> "*" PhieuThue : lap
   PhieuThue "1" *-- "*" ChiTietPhieuThue : chua
   TrangPhuc "1" --> "*" ChiTietPhieuThue : tham chieu
   PhieuThue "1" *-- "0..1" TheChap : co
   TrangPhuc "1" --> "*" LichSuBaoTri : co
   NguoiDung "1" --> "*" LichSuBaoTri : ghi nhan
   NguoiDung "1" --> "*" ChiTietPhieuThue : xac nhan tra
   NguoiDung "1" --> "*" TheChap : nhan
   NguoiDung "1" --> "*" PhieuThue : xu ly tra cuoi
   ChiTietPhieuThue "1" *-- "*" ChiTietPhuKien : chua
   ChiTietPhuKien "*" --> "1" PhuKien : chon
   CauHinhGia ..> PhieuThue : cung cap quy tac
   MauTrangPhuc "1" --> "*" NguoiDung : cap nhat

```

