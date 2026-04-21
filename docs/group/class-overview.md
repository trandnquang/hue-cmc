### 5.1. Class VaiTro (Role / Vai Trò)
**Thực thể:** Lớp định nghĩa các vai trò trong hệ thống và quyền hạn tương ứng.
**Vai trò:** Quản lý phân quyền cho ba loại người dùng: Lễ tân, Thủ kho, Quản lý.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maVaiTro | INT | PK | AUTO_INCREMENT | Mã định danh duy nhất của vai trò |
| loaiVaiTro | VaiTroEnum | NOT NULL, UNIQUE | N/A | Enum: LE_TAN, THU_KHO, QUAN_LY |
| moTa | VARCHAR(500) | NULLABLE | NULL | Mô tả chi tiết vai trò |
| quyen | JSON/ARRAY | NOT NULL | [] | Danh sách quyền hạn: [“thao_tac_phieu”, “xem_bao_cao”, …] |

**Ràng buộc Nghiệp vụ:**
1. Chỉ có 3 vai trò được định nghĩa: LE_TAN, THU_KHO, QUAN_LY
2. Mỗi vai trò phải có ít nhất 1 quyền
3. Không được xóa vai trò đang được sử dụng bởi nhân viên

---

### 5.2. Class NguoiDung (User / Người Dùng)
**Thực thể:** Lớp lưu trữ thông tin nhân viên, quản lý và quyền truy cập hệ thống.
**Vai trò:** Quản lý tài khoản người dùng, xác thực và phân quyền truy cập.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maNguoiDung | VARCHAR(20) | PK | N/A | Mã nhân viên (VD: NV001, NV002) |
| tenDangNhap | VARCHAR(50) | NOT NULL, UNIQUE | N/A | Tên đăng nhập duy nhất |
| matKhauHash | VARCHAR(255) | NOT NULL | N/A | Mật khẩu được mã hóa (bcrypt/SHA256) |
| hoTen | VARCHAR(100) | NOT NULL | N/A | Họ tên đầy đủ |
| maVaiTro | INT | FK (VaiTro), NOT NULL | N/A | Tham chiếu đến vai trò |
| dangHoatDong | BOOLEAN | NOT NULL | TRUE | Trạng thái hoạt động (soft-delete) |
| ngayTao | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Ngày tạo tài khoản |

**Ràng buộc Nghiệp vụ:** 1. Mật khẩu phải được mã hóa, không lưu plaintext 
2. Mã người dùng không được thay đổi sau khi tạo 
3. Khi dangHoatDong = FALSE, người dùng không thể đăng nhập 
4. Không được phép xóa cứng (hard-delete), chỉ được deactive

---

### 5.3. Class CauHinhGia (Price Configuration / Cấu Hình Giá)
**Thực thể:** Lớp lưu trữ các tham số tài chính toàn hệ thống.
**Vai trò:** Quản lý giá thuê, phí phạt quá hạn, phí đền bù và tỷ lệ đặt cọc.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maCauHinh | INT | PK | AUTO_INCREMENT | Mã cấu hình |
| giaThueCoBan | DECIMAL(10,2) | NOT NULL, >= 0 | N/A | Đơn giá thuê cơ bản (VND/item/day) |
| phiQuaHanMoiNgay | DECIMAL(10,2) | NOT NULL, >= 0 | N/A | Phí phạt mỗi ngày quá hạn (VND/item/day) |
| phiHuHongToiDa_Percent | DECIMAL(5,2) | NOT NULL, 0-100 | 50 | Phí đền bù tối đa % giá gốc |
| tiLeDatCoc_Percent | DECIMAL(5,2) | NOT NULL, 0-100 | 30 | Tỷ lệ tiền cọc % tổng tiền thuê |
| isActive | BOOLEAN | NOT NULL | TRUE | Cấu hình này có đang được dùng? |
| ngayCapNhat | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Lần cập nhật cuối cùng |
| maNguoiCapNhat | VARCHAR(20) | FK (NguoiDung), NOT NULL | N/A | Người cập nhật cấu hình |

**Ràng buộc Nghiệp vụ:** 1. Chỉ có 1 cấu hình được isActive = TRUE tại một thời điểm 
2. Khi tạo cấu hình mới, tự động deactive cấu hình cũ 
3. Tất cả giá trị đều phải >= 0 
4. Không được xóa cấu hình cũ, chỉ được deactive (audit trail) 
5. Mỗi cập nhật phải ghi nhận maNguoiCapNhat và ngayCapNhat

---

### 5.4. Class MauTrangPhuc (Costume Pattern / Mẫu Trang Phục)
**Thực thể:** Lớp đại diện cho loại trang phục theo danh mục (không phải từng bộ vật lý).
**Vai trò:** Quản lý danh mục sản phẩm, lưu mô tả, hình ảnh, giá mặc định.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maMauTrangPhuc | INT | PK | AUTO_INCREMENT | Mã danh mục trang phục |
| tenMau | VARCHAR(100) | NOT NULL | N/A | Tên mẫu (VD: “Áo Tấc Nữ Size M”) |
| loaiTrangPhuc | VARCHAR(50) | NOT NULL | N/A | Loại: Áo Tấc, Nhật Bình, Áo dài, … |
| moTa | TEXT | NULLABLE | NULL | Mô tả chi tiết (chất liệu, hình dáng, …) |
| urlHinhAnhMau | VARCHAR(500) | NOT NULL | N/A | URL hình ảnh minh họa |
| giaThueMacDinh | DECIMAL(10,2) | NOT NULL, >= 0 | N/A | Giá thuê mặc định (được override từ CauHinhGia) |
| dangHoatDong | BOOLEAN | NOT NULL | TRUE | Mẫu này còn kinh doanh? (soft-delete) |
| ngayTao | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Ngày thêm mẫu vào hệ thống |
| ngayCapNhat | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Lần cập nhật cuối cùng |
| maNguoiCapNhat | VARCHAR(20) | FK (NguoiDung), NOT NULL | N/A | Người cập nhật thông tin mẫu |

**Ràng buộc Nghiệp vụ:** 1. Không được xóa cứng, chỉ soft-delete (set dangHoatDong = FALSE) 
2. Mỗi mẫu phải có ít nhất 1 hình ảnh 
3. Giá thuê mặc định không được âm 
4. Khi soft-delete, những đơn vị vật lý vẫn giữ nguyên 
5. Mỗi thay đổi phải ghi nhận maNguoiCapNhat và ngayCapNhat

---

### 5.5. Class TrangPhuc (Costume Unit / Trang Phục - Đơn Vị Vật Lý)
**Thực thể:** Lớp đại diện cho từng bộ trang phục vật lý cụ thể.
**Vai trò:** Quản lý vòng đời từng bộ đồ từ khi mua đến khi thanh lý, theo dõi trạng thái và lịch sử bảo trì.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maTrangPhuc | VARCHAR(50) | PK | N/A | Mã định danh duy nhất (barcode hoặc QR code) |
| maMauTrangPhuc | INT | FK (MauTrangPhuc), NOT NULL | N/A | Tham chiếu đến mẫu trang phục |
| kichCo | VARCHAR(20) | NOT NULL | N/A | Size: XS, S, M, L, XL, … |
| mauSac | VARCHAR(50) | NOT NULL | N/A | Màu sắc: Đỏ, Xanh, Trắng, … |
| trangThai | TrangThaiDonVi | NOT NULL | SAN_SANG | State: SAN_SANG, DANG_THUE, CHO_KIEM_DINH, DANG_GIAT, DANG_SUA |
| ngayCapNhatTrangThai | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi nào trạng thái thay đổi lần cuối |
| maNguoiCapNhatTrangThai | VARCHAR(20) | FK (NguoiDung), NOT NULL | N/A | Ai cập nhật trạng thái |
| ngayTao | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi nào thêm vào kho |
| ngayCapNhat | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Cập nhật bản ghi lần cuối |

**Ràng buộc Nghiệp vụ:** 1. maTrangPhuc là unique identifier không thể thay đổi 
2. Chỉ đồ ở trạng thái SAN_SANG mới có thể cho thuê 
3. Không được phép xóa cứng bộ đồ (giữ lịch sử) 
4. Mỗi khi chuyển trạng thái phải ghi nhận timestamp và người cập nhật 
5. Từ DANG_THUE chỉ có thể chuyển sang CHO_KIEM_DINH 
6. Từ CHO_KIEM_DINH có thể chuyển sang DANG_GIAT, DANG_SUA, hoặc SAN_SANG

---

### 5.6. Class PhuKien (Accessory / Phụ Kiện)
**Thực thể:** Lớp lưu thông tin các phụ kiện kèm theo trang phục (mấn, quạt, guốc, …).
**Vai trò:** Quản lý danh mục phụ kiện, giá trị gốc, và số lượng tồn kho.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maPhuKien | INT | PK | AUTO_INCREMENT | Mã phụ kiện |
| tenPhuKien | VARCHAR(100) | NOT NULL | N/A | Tên: Mấn, Quạt, Guốc, Kiềng cổ, … |
| giaTriCoBan | DECIMAL(10,2) | NOT NULL, >= 0 | N/A | Giá trị gốc (dùng tính phí hư hỏng) |
| soLuongTonKho | INT | NOT NULL, >= 0 | 0 | Số lượng trong kho (không được âm) |
| dangHoatDong | BOOLEAN | NOT NULL | TRUE | Phụ kiện này còn dùng? |

**Ràng buộc Nghiệp vụ:** 1. Số lượng tồn kho không được âm 
2. Không được phép xóa phụ kiện đã được sử dụng (soft-delete) 
3. Giá trị cơ bản không được âm 
4. Khi khách hỏng phụ kiện, tính phí dựa vào giaTriCoBan

---

### 5.7. Class KhachHang (Customer / Khách Hàng)
**Thực thể:** Lớp lưu thông tin khách hàng và lịch sử giao dịch.
**Vai trò:** Quản lý hồ sơ khách hàng, liên hệ, và lịch sử thuê/trả.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maKhachHang | INT | PK | AUTO_INCREMENT | Mã khách hàng duy nhất |
| hoTen | VARCHAR(100) | NOT NULL | N/A | Họ tên khách |
| soDienThoai | VARCHAR(20) | NOT NULL, UNIQUE | N/A | Số điện thoại (dùng tra cứu nhanh) |
| soCCCD | VARCHAR(20) | NULLABLE | NULL | Số Căn Cước Công Dân |
| hangThanhVien | HangThanhVien | NOT NULL | VANG_LAI | Phân hạng khách hàng: VANG_LAI, THAN_THIET, VIP |
| diaChi | TEXT | NULLABLE | NULL | Địa chỉ liên hệ |
| email | VARCHAR(100) | NULLABLE | NULL | Email (gửi hóa đơn, nhắc nhở) |
| ngayTao | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Ngày tạo hồ sơ |
| ngayCapNhat | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Lần cập nhật thông tin cuối |

**Ràng buộc Nghiệp vụ:** 1. Số điện thoại là unique, dùng cho tra cứu nhanh 
2. Không được phép xóa cứng khách hàng (giữ lịch sử) 
3. Khi cập nhật thông tin, tự động update ngayCapNhat 
4. Email có thể để trống nhưng nếu có thì phải hợp lệ 
5. Số CCCD không được thay đổi sau khi tạo

---

### 5.8. Class PhieuThue (Rental Ticket / Phiếu Thuê)
**Thực thể:** Lớp đại diện cho một giao dịch thuê/trả (hóa đơn gốc).
**Vai trò:** Quản lý toàn bộ thông tin giao dịch từ check-out đến check-in, tính toán phí, và tất toán.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maPhieuThue | VARCHAR(50) | PK | N/A | Mã phiếu (VD: PHT20260420001) |
| maKhachHang | INT | FK (KhachHang), NOT NULL | N/A | Tham chiếu đến khách hàng |
| maNhanVienChoThue | VARCHAR(20) | FK (NguoiDung), NOT NULL | N/A | Lễ tân lập phiếu |
| ngayChoThue | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi nào khách cho thuê |
| hanTraDuKien | DATETIME | NOT NULL | N/A | Dự kiến khi nào trả (VD: +3 ngày) |
| ngayTraThucTe | DATETIME | NULLABLE | NULL | Ngày khách thực tế trả |
| soTienCocBanDau | DECIMAL(12,2) | NOT NULL, >= 0 | 0 | Tiền cọc lúc check-out |
| tongTienThue | DECIMAL(12,2) | NOT NULL, >= 0 | 0 | Tổng tiền thuê (snapshot) |
| phiQuaHan | DECIMAL(12,2) | NOT NULL, >= 0 | 0 | Phí phạt quá hạn (nếu có) |
| phiHuHong | DECIMAL(12,2) | NOT NULL, >= 0 | 0 | Phí đền bù hư hỏng (tính khi trả) |
| tongThanhToan | DECIMAL(12,2) | NOT NULL, >= 0 | 0 | Tổng thanh toán = tongTienThue + phiQuaHan + phiHuHong |
| soTienHoanLai | DECIMAL(12,2) | NOT NULL, >= 0 | 0 | Tiền hoàn lại = soTienCocBanDau - (phiQuaHan + phiHuHong) |
| trangThai | TrangThaiPhieu | NOT NULL | DANG_THUE | State: DANG_THUE, CHO_KIEM_DINH, HOAN_TAT, QUA_HAN |
| ghiChu | TEXT | NULLABLE | NULL | Ghi chú thêm từ lễ tân |
| ngayTao | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi lập phiếu |
| ngayCapNhat | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Cập nhật lần cuối |
| maNhanVienXuLyTraCuoi | VARCHAR(20) | FK (NguoiDung), NULLABLE | NULL | Lễ tân hoàn cọc cuối cùng |

**Ràng buộc Nghiệp vụ:** 1. Mã phiếu không được thay đổi sau khi tạo 
2. ngayChoThue không được trong tương lai 
3. hanTraDuKien phải sau ngayChoThue ít nhất 1 ngày 
4. Chỉ khi trả xong tất cả bộ đồ (ChiTietPhieuThue.daTra = TRUE), phiếu mới chuyển sang CHO_KIEM_DINH 
5. Tính phí quá hạn = (ngayTraThucTe - hanTraDuKien) * phiQuaHanMoiNgay * số bộ đồ 
6. Phí hư hỏng phải <= phiHuHongToiDa_Percent * tổng giá trang phục 
7. Không được phép xóa phiếu sau khi tạo (audit trail)

---

### 5.9. Class ChiTietPhieuThue (Rental Ticket Detail / Chi Tiết Phiếu Thuê)
**Thực thể:** Lớp lưu thông tin từng bộ đồ trong một phiếu thuê.
**Vai trò:** Chi tiết hóa các bộ đồ được thuê, giá tại thời điểm đó, tình trạng khi trả.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maChiTiet | INT | PK | AUTO_INCREMENT | Mã chi tiết |
| maPhieuThue | VARCHAR(50) | FK (PhieuThue), NOT NULL | N/A | Tham chiếu phiếu thuê |
| maTrangPhuc | VARCHAR(50) | FK (TrangPhuc), NOT NULL | N/A | Trang phục được thuê |
| giaThueThoiDiem | DECIMAL(10,2) | NOT NULL, >= 0 | N/A | Giá thuê tại thời điểm lập phiếu (snapshot) |
| phiHuHongThucTe | DECIMAL(10,2) | NOT NULL, >= 0 | 0 | Phí đền bù hư hỏng thực tế (tính khi kiểm định) |
| ghiChuTinhTrangTra | TEXT | NULLABLE | NULL | Ghi chú tình trạng khi khách trả (VD: “Rách tay áo 5cm”) |
| daTra | BOOLEAN | NOT NULL | FALSE | Khách đã trả bộ đồ này chưa? |
| ngayTra | DATETIME | NULLABLE | NULL | Khi nào khách trả bộ đồ này |
| maNhanVienXacNhanTra | VARCHAR(20) | FK (NguoiDung), NULLABLE | NULL | Lễ tân xác nhận trả đồ |

**Ràng buộc Nghiệp vụ:** 1. Giá thuê snapshot không được thay đổi sau khi lập phiếu 
2. Chỉ khi daTra = TRUE, mới có thể tính phí hư hỏng 
3. Nếu daTra = FALSE, thì ngayTra phải NULL 
4. Mỗi khi xác nhận trả, phải ghi nhận maNhanVienXacNhanTra và ngayTra 
5. Phí hư hỏng phải >= 0 và <= phiHuHongToiDa_Percent * giaThueThoiDiem 
6. Không được xóa chi tiết phiếu (giữ lịch sử)

---

### 5.10. Class ChiTietPhuKien (Accessory Detail / Chi Tiết Phụ Kiện)
**Thực thể:** Lớp lưu thông tin phụ kiện kèm theo mỗi bộ đồ trong phiếu thuê.
**Vai trò:** Quản lý danh sách phụ kiện cho từng trang phục, theo dõi trả/không trả và tính phí hư hỏng.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maChiTietPhuKien | INT | PK | AUTO_INCREMENT | Mã chi tiết phụ kiện |
| maChiTiet | INT | FK (ChiTietPhieuThue), NOT NULL | N/A | Tham chiếu chi tiết phiếu thuê |
| maPhuKien | INT | FK (PhuKien), NOT NULL | N/A | Trang phục loại phụ kiện |
| soLuong | INT | NOT NULL, > 0 | 1 | Số lượng phụ kiện (VD: 1 cái mấn) |
| tinhTrang | VARCHAR(100) | NULLABLE | NULL | Tình trạng khi trả: “Tốt”, “Rách”, “Mất”, … |
| daHoan | BOOLEAN | NOT NULL | FALSE | Khách có hoàn trả phụ kiện? |

**Ràng buộc Nghiệp vụ:** 1. Số lượng phải > 0 
2. Nếu daHoan = FALSE, phiếu thuê không thể được tất toán 
3. Nếu tình trạng = “Mất”, phải tính phí = soLuong * giaTriCoBan (PhuKien) 
4. Nếu tình trạng = “Rách/Bẩn”, tính phí = soLuong * 30% * giaTriCoBan 
5. Mỗi phụ kiện không hoàn trả, tính tiền phạt

---

### 5.11. Class TheChap (Collateral / Thế Chấp)
**Thực thể:** Lớp quản lý tài sản thế chấp (tiền mặt, CCCD, hộ chiếu) từ khách hàng.
**Vai trò:** Lưu trữ thông tin tài sản cọc, tình trạng, hình ảnh đối chứng, hoàn cọc.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maTheChap | INT | PK | AUTO_INCREMENT | Mã tài sản cọc |
| maPhieuThue | VARCHAR(50) | FK (PhieuThue), UNIQUE | N/A | 1 phiếu chỉ có 1 tài sản cọc (0..1) |
| loai | LoaiTheChap | NOT NULL | TIEN_MAT | Enum: TIEN_MAT, CCCD, KHAC |
| soTienMat | DECIMAL(12,2) | NULLABLE | 0 | Nếu loại TIEN_MAT, số tiền (VND) |
| soCCCD_HoChieu | VARCHAR(50) | NULLABLE | NULL | Nếu loại CCCD, ghi số CCCD/Hộ chiếu |
| urlAnhTheChap | VARCHAR(500) | NOT NULL | N/A | URL ảnh tài sản cọc (CCCD 2 mặt hoặc chứng minh thư) |
| maNhanVienNhanThe | VARCHAR(20) | FK (NguoiDung), NOT NULL | N/A | Lễ tân nào nhận cọc |
| ngayNhanThe | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi nào nhận cọc |
| ghiChuTinhTrangThe | TEXT | NULLABLE | NULL | Ghi chú tình trạng: “Sạch”, “Hơi bẩn”, … |
| daHoanCoc | BOOLEAN | NOT NULL | FALSE | Đã hoàn cọc cho khách chưa? |
| maNhanVienHoanCoc | VARCHAR(20) | FK (NguoiDung), NULLABLE | NULL | Lễ tân hoàn cọc |
| ngayHoanCoc | DATETIME | NULLABLE | NULL | Khi nào hoàn cọc |

**Ràng buộc Nghiệp vụ:** 1. Mỗi phiếu thuê chỉ có tối đa 1 tài sản cọc 
2. Nếu loại = TIEN_MAT, soTienMat > 0 và soCCCD_HoChieu = NULL 
3. Nếu loại = CCCD, soCCCD_HoChieu phải có giá trị 
4. Phải có hình ảnh đối chứng (urlAnhTheChap) 
5. Chỉ hoàn cọc sau khi phiếu đã tất toán hoàn toàn 
6. Tiền hoàn không được âm: soTienMat - phiPhạt >= 0 
7. Mỗi ghi nhận phải lưu timestamp và người xử lý

---

### 5.12. Class LichSuBaoTri (Maintenance History / Lịch Sử Bảo Trì)
**Thực thể:** Lớp ghi lại toàn bộ lần bảo trì/sửa chữa của từng trang phục.
**Vai trò:** Theo dõi vòng đời sản phẩm, lý do hư hỏng, chi phí sửa chữa, dự kiến hành động.

| Attribute | Kiểu Dữ Liệu | Constraint | Default | Mô Tả |
| :--- | :--- | :--- | :--- | :--- |
| maLichSuBaoTri | INT | PK | AUTO_INCREMENT | Mã lịch sử bảo trì |
| maTrangPhuc | VARCHAR(50) | FK (TrangPhuc), NOT NULL | N/A | Trang phục được bảo trì |
| ngayBaoTri | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi nào gửi bảo trì |
| loaiLoi | VARCHAR(100) | NOT NULL | N/A | Loại lỗi: “Rách”, “Bẩn”, “Nhăn”, “Hỏng khóa”, … |
| chiPhiBaoTri | DECIMAL(10,2) | NOT NULL, >= 0 | 0 | Chi phí sửa chữa (nếu phải trả bên ngoài) |
| ngayHoanTraDuKien | DATETIME | NULLABLE | NULL | Dự kiến khi nào xong |
| ngayHoanTraThucTe | DATETIME | NULLABLE | NULL | Thực tế khi nào xong |
| maNhanVienGhiNhan | VARCHAR(20) | FK (NguoiDung), NOT NULL | N/A | Thủ kho ghi nhận hư hỏng |
| moTaChiTiet | TEXT | NOT NULL | N/A | Mô tả chi tiết về tình trạng, nguyên nhân |
| ngayTao | DATETIME | NOT NULL | CURRENT_TIMESTAMP | Khi tạo bản ghi |

**Ràng buộc Nghiệp vụ:** 1. Ngày bảo trì phải <= ngày hôm nay 
2. ngayHoanTraDuKien phải > ngayBaoTri 
3. ngayHoanTraThucTe chỉ được điền khi bảo trì xong 
4. Chi phí bảo trì >= 0 
5. Mỗi lần bảo trì, TrangPhuc.trangThai phải là DANG_SUA hoặc DANG_GIAT 
6. Sau khi hoàn trả, trạng thái TrangPhuc phải chuyển sang SAN_SANG 
7. Không được xóa lịch sử bảo trì (audit trail)

---

### 5.13. Enum VaiTroEnum (Role Type)

| Giá trị | Mô Tả |
| :--- | :--- |
| **LE_TAN** | Lễ tân - Tiếp khách, lập phiếu thuê/trả, quản lý hồ sơ khách |
| **THU_KHO** | Thủ kho - Quản lý kho, kiểm định, bảo trì, cập nhật trạng thái |
| **QUAN_LY** | Quản lý - Cấu hình hệ thống, xem báo cáo, phân quyền nhân viên |

---

### 5.14. Enum TrangThaiDonVi (Unit Status)

| Giá trị | Mô Tả | Chuyển tiếp |
| :--- | :--- | :--- |
| **SAN_SANG** | Đồ sẵn sàng cho thuê | → DANG_THUE |
| **DANG_THUE** | Khách đang thuê | → CHO_KIEM_DINH |
| **CHO_KIEM_DINH** | Vừa trả, chờ kiểm định | → DANG_GIAT / DANG_SUA / SAN_SANG |
| **DANG_GIAT** | Đang giặt ủi | → SAN_SANG |
| **DANG_SUA** | Đang sửa chữa | → SAN_SANG |

---

### 5.15. Enum TrangThaiPhieu (Rental Status)

| Giá trị | Mô Tả |
| :--- | :--- |
| **DANG_THUE** | Phiếu vừa lập, khách đang mang đồ |
| **CHO_KIEM_DINH** | Khách trả xong, chờ Thủ kho kiểm định |
| **HOAN_TAT** | Tất toán xong, hoàn cọc/thanh toán xong |
| **QUA_HAN** | Khách quá hạn trả (thêm phí phạt) |

---

### 5.16. Enum LoaiTheChap (Collateral Type)

| Giá trị | Mô Tả |
| :--- | :--- |
| **TIEN_MAT** | Tiền mặt (số tiền stored trong soTienMat) |
| **CCCD** | Căn Cước Công Dân hoặc Hộ chiếu (số stored trong soCCCD_HoChieu) |
| **KHAC** | Loại khác (cần mô tả trong ghiChuTinhTrangThe) |

---

### 5.17. Enum HangThanhVien (Customer Tier)

| Giá trị | Mô Tả | Quy định Đặt Cọc Đề Xuất |
| :--- | :--- | :--- |
| **VANG_LAI** | Khách mới hoặc thuê dưới 3 lần | Mặc định 50% |
| **THAN_THIET** | Khách quen (>= 3 lần) | Giảm giá cọc còn 30% |
| **VIP** | Khách VIP (>= 10 lần) | Miễn cọc tiền mặt, chỉ thu CCCD |