# PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
# Phần mềm Quản lý Cửa hàng Cho thuê Cổ phục Huế

> **Ghi chú sử dụng tài liệu này:**
> - **PlantUML** (khối `plantuml`): Dán vào StarUML hoặc https://www.plantuml.com để render Use Case Diagram
> - **Mermaid** (khối `mermaid`): Dán vào https://mermaid.live hoặc tích hợp trực tiếp vào web/docs

---

## PHẦN I — ĐÁNH GIÁ HIỆN TRẠNG VÀ PHÂN TÍCH LỖI

### 1.1 Lỗi Nghiêm Trọng Trong Use Case Diagram Hiện Tại

| # | Lỗi phát hiện | Hậu quả kỹ thuật | Cách sửa |
|---|--------------|-----------------|---------|
| 1 | **"Đăng nhập" làm hub trung tâm** — mọi UC đều dùng `<<include>>` trỏ vào | `<<include>>` nghĩa là UC A *bắt buộc* gọi UC B. Nếu "Lập phiếu thuê" include "Đăng nhập" thì mỗi lần lập phiếu actor phải đăng nhập lại — vô lý về nghiệp vụ | Đăng nhập là UC độc lập; actor kết nối TRỰC TIẾP đến UC của mình |
| 2 | **Use case "cô đơn"** — nhiều UC không kết nối với bất kỳ actor nào | Vi phạm nguyên lý cơ bản: không có hành vi nào tự phát sinh | Mỗi UC phải có ≥1 actor |
| 3 | **Hướng mũi tên `<<extend>>` sai chiều** | Hiểu ngược nghĩa: UC mở rộng `extend` UC cơ sở (không phải ngược lại) | `UCMoRong ..> UCCoSo : <<extend>>` |
| 4 | **Thiếu System Boundary** | Không xác định được ranh giới hệ thống | Thêm `rectangle` bao quanh tất cả UC |
| 5 | **Nhân viên Lễ tân có "Xem thống kê doanh thu"** | Vi phạm RBAC — chức năng chỉ dành cho Quản lý | Chuyển sang actor Quản lý |
| 6 | **Lặp "Đăng nhập" nhiều lần** trong các biểu đồ phân theo actor | Không nhất quán, gây rối | Mỗi actor kết nối đến UC Đăng nhập một lần |

### 1.2 Lỗi Trong Class Diagram Hiện Tại

| # | Lỗi phát hiện | Hậu quả |
|---|--------------|---------|
| 1 | `SanPham.soLuong: int` — gộp Model lẫn Instance vật lý | Không thể trace từng bộ đồ riêng lẻ; không có barcode |
| 2 | `TrangThaiSanPham` chỉ có 2 giá trị (Có sẵn/Không có sẵn) | Không quản lý được trạng thái: đang giặt, đang sửa, hư hỏng |
| 3 | `ChiTietHoaDon` không lưu snapshot giá tại thời điểm checkout | Khi admin đổi giá → hóa đơn cũ bị tính sai |
| 4 | Thiếu `PhucKien`, `LichSuBaoTri` | Không quản lý phụ kiện, không trace vòng đời bảo trì |
| 5 | Thiếu `VaiTro` (Role) | Không phân quyền RBAC được |
| 6 | `TaiSanCoc` lưu hình ảnh CCCD | **Vi phạm Nghị định 144/2021/NĐ-CP** — bị phạt 5–10 triệu đồng |
| 7 | Thiếu tầng `DatabaseDao` | Vi phạm yêu cầu kiến trúc phân tầng của giảng viên |
| 8 | `ViTri` class vô nghĩa không liên kết nghiệp vụ nào | Xóa khỏi thiết kế |

### 1.3 Định Hướng Kiến Trúc Mới

```
Presentation (ReactJS / Desktop UI)
         ↓ REST API / Direct Call
Controller / Service (Business Logic)
         ↓
DatabaseDao (Interface — Data Access Layer)
         ↓
PostgreSQL / MySQL (Persistence)
```

**Quy tắc vàng:**
- Không gọi DB trực tiếp từ Controller
- Mọi truy vấn đi qua `DatabaseDao`
- Mọi giao dịch nghiệp vụ phức tạp gói trong **Transaction** (ACID)

---

## PHẦN II — ĐẶC TẢ YÊU CẦU HỆ THỐNG (SRS)

### 2.1 Tổng Quan Hệ Thống

**Tên hệ thống:** Phần mềm Quản lý Cửa hàng Cho thuê Cổ phục

**Phạm vi:** Số hóa toàn bộ quy trình từ tiếp nhận khách → cho thuê → nhận trả đồ → quản lý kho → báo cáo

**Ngoài phạm vi:** Vận chuyển, đặt lịch online, kế toán thuế, nhập hàng từ NCC

### 2.2 Tác Nhân (Actors)

**Actor 1: Nhân viên Lễ tân (Receptionist)**
- Tiếp đón khách, tư vấn mẫu, lập phiếu thuê, nhận đồ trả, quản lý KH
- **Không được:** xóa hóa đơn đã hoàn tất, xem báo cáo tổng doanh thu, sửa đơn giá

**Actor 2: Nhân viên Thủ kho (Inventory Staff)**
- Kiểm định chất lượng đồ sau trả, cập nhật trạng thái sản phẩm, ghi nhận bảo trì
- **Không được:** lập phiếu thuê, thu tiền khách, xem báo cáo

**Actor 3: Quản lý cửa hàng (Admin/Manager)**
- Toàn quyền: cấu hình hệ thống, quản lý nhân viên, quản lý danh mục, xem báo cáo

### 2.3 Danh Sách Use Case

| Mã | Tên Use Case | Actor chính | Actor phụ | Ghi chú |
|----|-------------|------------|---------|---------|
| UC01 | Đăng nhập | Tất cả | — | Bắt buộc trước mọi thao tác |
| UC02 | Đăng xuất | Tất cả | — | |
| UC03 | Đổi mật khẩu | Tất cả | — | |
| UC04 | Quản lý hồ sơ khách hàng | Lễ tân | Quản lý | Thêm/sửa/tra cứu |
| UC05 | Tra cứu sản phẩm | Lễ tân, Thủ kho | Quản lý | Theo tên/mã/trạng thái |
| UC06 | Lập phiếu thuê | Lễ tân | — | `<<include>>` UC04, UC05 |
| UC07 | Nhận trả đồ (Check-in) | Lễ tân | — | `<<extend>>` Tính phí quá hạn |
| UC08 | Xem lịch sử giao dịch | Lễ tân | Quản lý | |
| UC09 | Kiểm định sản phẩm sau trả | Thủ kho | — | `<<include>>` UC10 |
| UC10 | Cập nhật trạng thái sản phẩm | Thủ kho | — | |
| UC11 | Ghi nhận bảo trì/hư hỏng | Thủ kho | — | `<<extend>>` từ UC09 |
| UC12 | Quản lý danh mục sản phẩm | Quản lý | — | CRUD mẫu + item vật lý |
| UC13 | Quản lý nhân viên | Quản lý | — | CRUD + phân quyền RBAC |
| UC14 | Cấu hình hệ thống | Quản lý | — | Giá thuê, phí phạt, % cọc |
| UC15 | Xem báo cáo & Dashboard | Quản lý | — | Doanh thu, tần suất SP |

### 2.4 Quy Tắc Nghiệp Vụ Cốt Lõi

**BR-01: Tiền cọc bắt buộc**
```
Tiền_cọc = Σ(GiaTriDenBu của từng TrangPhucVatLy) + Σ(GiaTriDenBu × SoLuong của PhucKien)
```
Không thu giữ CCCD/Hộ chiếu vật lý (vi phạm pháp luật). Chỉ ghi số VNeID để nhận dạng.

**BR-02: Tính phí quá hạn**
```
NếuThucTeTra > DuKienTra + GioChapNhan_Config:
    PhiPhat = TongTienThue × TiLePhiPhatMoiGio × SoGioTre
    PhiPhat = min(PhiPhat, SoTienCoc)
```

**BR-03: Snapshot giá**
```
Khi checkout → lưu đơn giá NGAY LÚC ĐÓ vào ChiTietPhieuThue.giaThueSnapshot
→ Thay đổi giá sau này KHÔNG ảnh hưởng hóa đơn cũ
```

**BR-04: Máy trạng thái sản phẩm (FSM)**
```
SAN_SANG → DANG_THUE (khi lập phiếu thuê)
DANG_THUE → CHO_KIEM_DINH (khi khách trả đồ)
CHO_KIEM_DINH → SAN_SANG (thủ kho kiểm tra OK)
CHO_KIEM_DINH → DANG_GIAT (thủ kho xác nhận bẩn)
CHO_KIEM_DINH → DANG_SUA (thủ kho xác nhận hỏng)
DANG_GIAT → SAN_SANG (giặt xong)
DANG_SUA → SAN_SANG (sửa xong)
DANG_SUA → HU_HONG (không thể sửa)
```

**BR-05: Phân quyền RBAC**
| Chức năng | Lễ tân | Thủ kho | Quản lý |
|-----------|--------|---------|---------|
| Lập phiếu thuê | ✓ | ✗ | ✗ |
| Nhận trả đồ | ✓ | ✗ | ✗ |
| Cập nhật trạng thái kho | ✗ | ✓ | ✓ |
| Xem báo cáo doanh thu | ✗ | ✗ | ✓ |
| Quản lý nhân viên | ✗ | ✗ | ✓ |
| Cấu hình hệ thống | ✗ | ✗ | ✓ |
| Quản lý danh mục SP | ✗ | ✗ | ✓ |

### 2.5 Yêu Cầu Phi Chức Năng

| Tiêu chí | Đặc tả định lượng |
|---------|-----------------|
| **Hiệu năng** | Response Time < 0.5s cho tra cứu; ≥50 giao dịch đồng thời không deadlock |
| **Bảo mật** | Mật khẩu băm BCrypt; Parameterized Queries (chống SQL Injection); RBAC nghiêm ngặt |
| **Toàn vẹn DL** | ACID Transaction cho mọi phiếu thuê; Rollback tự động khi lỗi |
| **Giao diện** | 100% tiếng Việt; thông báo lỗi không trách móc; hỗ trợ quét Barcode |
| **Phục hồi** | Backup mỗi ngày; phục hồi dữ liệu < 15 phút |

---

## PHẦN III — BIỂU ĐỒ USE CASE

> Sử dụng PlantUML syntax (copy vào StarUML hoặc https://www.plantuml.com)

### 3.1 Overview Use Case Diagram (Tổng quan)

```plantuml
@startuml UC_Overview
left to right direction
skinparam actorStyle awesome
skinparam packageStyle rectangle
skinparam usecase {
  BackgroundColor LightYellow
  BorderColor DarkOrange
}

actor "Lễ Tân\n(Receptionist)" as LT #LightBlue
actor "Thủ Kho\n(Inventory)" as TK #LightGreen
actor "Quản Lý\n(Admin)" as QL #LightSalmon

rectangle "Phần mềm Quản lý Cửa hàng Cho thuê Cổ phục" {

  package "Xác thực hệ thống" {
    usecase "UC01\nĐăng nhập" as UC01
    usecase "UC02\nĐăng xuất" as UC02
    usecase "UC03\nĐổi mật khẩu" as UC03
  }

  package "Nghiệp vụ Lễ Tân" {
    usecase "UC04\nQuản lý Khách hàng" as UC04
    usecase "UC05\nTra cứu Sản phẩm" as UC05
    usecase "UC06\nLập Phiếu Thuê" as UC06
    usecase "UC07\nNhận Trả Đồ" as UC07
    usecase "UC08\nXem Lịch sử GD" as UC08
  }

  package "Nghiệp vụ Thủ Kho" {
    usecase "UC09\nKiểm định SP sau trả" as UC09
    usecase "UC10\nCập nhật Trạng thái Kho" as UC10
    usecase "UC11\nGhi nhận Bảo trì" as UC11
  }

  package "Quản trị Hệ thống" {
    usecase "UC12\nQuản lý Danh mục SP" as UC12
    usecase "UC13\nQuản lý Nhân viên" as UC13
    usecase "UC14\nCấu hình Hệ thống" as UC14
    usecase "UC15\nXem Báo cáo & Dashboard" as UC15
  }

  ' Các use case con (không hiển thị actor)
  usecase "Thêm mới KH" as UC04a
  usecase "Cập nhật thông tin KH" as UC04b
  usecase "Tính tiền cọc tự động" as UC06a
  usecase "Tính phí quá hạn" as UC07a
  usecase "Thêm mới nhân viên" as UC13a
  usecase "Phân quyền nhân viên" as UC13b
}

' Kết nối Actor - Use Case
LT --> UC01
LT --> UC02
LT --> UC03
LT --> UC04
LT --> UC05
LT --> UC06
LT --> UC07
LT --> UC08

TK --> UC01
TK --> UC02
TK --> UC03
TK --> UC05
TK --> UC09
TK --> UC10
TK --> UC11

QL --> UC01
QL --> UC02
QL --> UC03
QL --> UC12
QL --> UC13
QL --> UC14
QL --> UC15

' Include (bắt buộc gọi)
UC06 ..> UC04 : <<include>>
UC06 ..> UC05 : <<include>>
UC06 ..> UC06a : <<include>>
UC09 ..> UC05 : <<include>>
UC09 ..> UC10 : <<include>>

' Extend (tùy điều kiện)
UC04 <.. UC04a : <<extend>>
UC04 <.. UC04b : <<extend>>
UC07 <.. UC07a : <<extend>>\n[trả trễ]
UC09 <.. UC11 : <<extend>>\n[hàng hư hỏng]
UC13 <.. UC13a : <<extend>>
UC13 <.. UC13b : <<extend>>

@enduml
```

### 3.2 Use Case Diagram — Nhân viên Lễ Tân

```plantuml
@startuml UC_LeTan
left to right direction
skinparam actorStyle awesome

actor "Nhân viên\nLễ Tân" as LT #LightBlue

rectangle "Phần mềm Quản lý Cổ phục - Phân hệ Lễ Tân" {

  usecase "Đăng nhập" as UC01
  usecase "Đăng xuất" as UC02
  usecase "Đổi mật khẩu" as UC03

  package "Quản lý Khách hàng" {
    usecase "Tra cứu thông tin KH" as UC04
    usecase "Thêm mới khách hàng" as UC04a
    usecase "Cập nhật thông tin KH" as UC04b
    usecase "Xem lịch sử thuê của KH" as UC04c
  }

  package "Quản lý Phiếu Thuê" {
    usecase "Tra cứu sản phẩm" as UC05
    usecase "Lập phiếu thuê\n(Check-out)" as UC06
    usecase "Tính tiền cọc\ntự động" as UC06a
    usecase "Nhận trả đồ\n(Check-in)" as UC07
    usecase "Tính phí\nquá hạn" as UC07a
    usecase "Tất toán hóa đơn" as UC07b
  }

  usecase "Xem lịch sử\ngiao dịch" as UC08
}

LT --> UC01
LT --> UC02
LT --> UC03
LT --> UC04
LT --> UC05
LT --> UC06
LT --> UC07
LT --> UC08

' Include
UC06 ..> UC04 : <<include>>
UC06 ..> UC05 : <<include>>
UC06 ..> UC06a : <<include>>
UC07 ..> UC07b : <<include>>

' Extend
UC04 <.. UC04a : <<extend>>
UC04 <.. UC04b : <<extend>>
UC04 <.. UC04c : <<extend>>
UC07 <.. UC07a : <<extend>>\n[trả trễ hơn\nthời gian cho phép]

@enduml
```

### 3.3 Use Case Diagram — Nhân viên Thủ Kho

```plantuml
@startuml UC_ThuKho
left to right direction
skinparam actorStyle awesome

actor "Nhân viên\nThủ Kho" as TK #LightGreen

rectangle "Phần mềm Quản lý Cổ phục - Phân hệ Thủ Kho" {

  usecase "Đăng nhập" as UC01
  usecase "Đăng xuất" as UC02
  usecase "Đổi mật khẩu" as UC03
  usecase "Tra cứu sản phẩm" as UC05

  package "Quản lý Kho" {
    usecase "Kiểm định SP\nsau trả" as UC09
    usecase "Cập nhật\ntrạng thái SP" as UC10
    usecase "Ghi nhận\nbảo trì / hư hỏng" as UC11
    usecase "Xem danh sách\nSP đang bảo trì" as UC11a
  }
}

TK --> UC01
TK --> UC02
TK --> UC03
TK --> UC05
TK --> UC09
TK --> UC11a

' Include
UC09 ..> UC05 : <<include>>
UC09 ..> UC10 : <<include>>

' Extend
UC09 <.. UC11 : <<extend>>\n[SP hư hỏng\nkhi trả]

@enduml
```

### 3.4 Use Case Diagram — Quản lý Cửa Hàng

```plantuml
@startuml UC_QuanLy
left to right direction
skinparam actorStyle awesome

actor "Quản lý\nCửa hàng" as QL #LightSalmon

rectangle "Phần mềm Quản lý Cổ phục - Phân hệ Quản trị" {

  usecase "Đăng nhập" as UC01
  usecase "Đăng xuất" as UC02
  usecase "Đổi mật khẩu" as UC03

  package "Quản trị Danh mục" {
    usecase "Quản lý danh mục SP" as UC12
    usecase "Thêm mới SP / Mẫu" as UC12a
    usecase "Sửa thông tin SP" as UC12b
    usecase "Ẩn / Ngưng SP" as UC12c
    usecase "In barcode SP" as UC12d
  }

  package "Quản trị Nhân sự" {
    usecase "Quản lý nhân viên" as UC13
    usecase "Thêm mới nhân viên" as UC13a
    usecase "Phân quyền nhân viên" as UC13b
    usecase "Vô hiệu hóa TK" as UC13c
  }

  package "Cấu hình & Báo cáo" {
    usecase "Cấu hình hệ thống" as UC14
    usecase "Xem báo cáo\n& Dashboard" as UC15
    usecase "Xuất báo cáo Excel" as UC15a
  }
}

QL --> UC01
QL --> UC02
QL --> UC03
QL --> UC12
QL --> UC13
QL --> UC14
QL --> UC15

' Extend
UC12 <.. UC12a : <<extend>>
UC12 <.. UC12b : <<extend>>
UC12 <.. UC12c : <<extend>>
UC12 <.. UC12d : <<extend>>
UC13 <.. UC13a : <<extend>>
UC13 <.. UC13b : <<extend>>
UC13 <.. UC13c : <<extend>>
UC15 <.. UC15a : <<extend>>

@enduml
```

---

## PHẦN IV — ĐẶC TẢ USE CASE (USE CASE SPECIFICATION)

### UC06: Lập Phiếu Thuê (Check-out)

| Mục | Nội dung |
|-----|---------|
| **Mã UC** | UC06 |
| **Tên** | Lập Phiếu Thuê (Check-out) |
| **Actor chính** | Nhân viên Lễ tân |
| **Mô tả** | Lễ tân tạo hợp đồng thuê, ghi nhận sản phẩm và phụ kiện, thu tiền cọc |
| **Tiền điều kiện** | Lễ tân đã đăng nhập; Sản phẩm ở trạng thái SAN_SANG |
| **Hậu điều kiện** | Phiếu thuê được tạo; sản phẩm chuyển trạng thái DANG_THUE; tồn kho phụ kiện giảm |

**Luồng chính:**
1. Lễ tân nhập số điện thoại khách hàng
2. Hệ thống tìm kiếm → Hiển thị thông tin KH (nếu có) hoặc yêu cầu tạo mới
3. Lễ tân quét barcode từng bộ trang phục
4. Hệ thống kiểm tra trạng thái: nếu DANG_THUE/HU_HONG → hiển thị cảnh báo đỏ, từ chối thêm
5. Lễ tân chọn phụ kiện đi kèm và số lượng
6. Hệ thống tự động tính tiền cọc = Σ(GiaTriDenBu)
7. Lễ tân nhập giờ dự kiến trả
8. Lễ tân xác nhận, thu tiền cọc
9. Hệ thống tạo phiếu thuê, cập nhật trạng thái sản phẩm → DANG_THUE

**Luồng ngoại lệ:**
- **E1**: Khách hàng trong Blacklist → hiển thị cảnh báo vàng, yêu cầu xác nhận của Quản lý
- **E2**: Sản phẩm không ở trạng thái SAN_SANG → từ chối, hiển thị trạng thái hiện tại
- **E3**: Giao dịch DB thất bại → Rollback toàn bộ, hiển thị lỗi

---

### UC07: Nhận Trả Đồ (Check-in)

| Mục | Nội dung |
|-----|---------|
| **Mã UC** | UC07 |
| **Tên** | Nhận Trả Đồ (Check-in) & Tất toán |
| **Actor chính** | Nhân viên Lễ tân |
| **Tiền điều kiện** | Tồn tại phiếu thuê ở trạng thái ACTIVE |
| **Hậu điều kiện** | Phiếu thuê COMPLETED; sản phẩm chuyển CHO_KIEM_DINH; tiền hoàn trả khách |

**Luồng chính:**
1. Lễ tân nhập mã phiếu thuê hoặc quét barcode hóa đơn
2. Hệ thống hiển thị checklist: danh sách sản phẩm + phụ kiện cần trả
3. Lễ tân đối chiếu vật lý, xác nhận số lượng phụ kiện trả về
4. **[Extend]** Nếu giờ thực tế trả > giờ dự kiến + thời gian châm chước:
   - Hệ thống tự động tính: `PhiPhat = TongTienThue × TiLePhiPhat × SoGioTre`
5. Hệ thống tính: `TienTraLai = TienCoc - TongTienThue - PhiPhat`
6. Lễ tân xác nhận và hoàn tiền
7. Hệ thống cập nhật phiếu thuê → COMPLETED; sản phẩm → CHO_KIEM_DINH

---

## PHẦN V — CLASS DIAGRAM (ĐÃ SỬA HOÀN CHỈNH)

```mermaid
classDiagram
    direction TB

    class VaiTro {
        +int id
        +String tenVaiTro
        +String moTa
        +kiemTraQuyen(quyen String) bool
    }

    class NguoiDung {
        +int id
        +String tenDangNhap
        +String matKhauHash
        +String email
        +bool kichHoat
        +DateTime thoiGianTao
        +int vaiTroId
        +dangNhap(user String, pass String) bool
        +doiMatKhau(matKhauCu String, matKhauMoi String) void
        +voHieuHoa() void
    }

    class KhachHang {
        +int id
        +String hoTen
        +String soDienThoai
        +String vneidNumber
        +String diaChi
        +bool trongBlacklist
        +getRentalHistory() List
        +isBlacklisted() bool
    }

    class LoaiTrangPhuc {
        +int id
        +String tenLoai
    }

    class MauTrangPhuc {
        +int id
        +String tenMau
        +String hinhAnh
        +Decimal giaThueCoban
        +Decimal giaTriDenBu
        +int loaiTrangPhucId
    }

    class TrangPhucVatLy {
        +int id
        +String barcode
        +String kichCo
        +String mauSac
        +TrangThaiItem trangThai
        +int mauTrangPhucId
        +doiTrangThai(trangThaiMoi TrangThaiItem) void
        +taoLogBaoTri(moTa String) void
    }

    class TrangThaiItem {
        <<enumeration>>
        SAN_SANG
        DANG_THUE
        CHO_KIEM_DINH
        DANG_GIAT
        DANG_SUA
        HU_HONG
    }

    class PhucKien {
        +int id
        +String tenPhucKien
        +Decimal giaThue
        +Decimal giaTriDenBu
        +int soLuongTon
        +int soLuongKhaDung
        +bool kichHoat
        +giam(soLuong int) void
        +tang(soLuong int) void
    }

    class PhieuThue {
        +int id
        +DateTime thoiGianThue
        +DateTime duKienTra
        +DateTime thucTeTra
        +Decimal tienCoc
        +Decimal phiPhat
        +Decimal tongTienThue
        +Decimal tienTraLai
        +String trangThai
        +String ghiChu
        +int khachHangId
        +int lecTanId
        +tinhPhiPhatQuaHan(tiLe Decimal, gioChapNhan int) Decimal
        +tinhTienTraLai() Decimal
        +tatToanHoaDon() void
    }

    class ChiTietPhieuThue {
        +int id
        +int phieuThueId
        +int trangPhucVatLyId
        +Decimal giaThueSnapshot
        +Decimal phiDenBu
        +String trangThaiTruocThue
        +String trangThaiSauThue
        +String ghiChu
    }

    class ChiTietPhucKien {
        +int id
        +int phieuThueId
        +int phucKienId
        +int soLuongYeuCau
        +int soLuongTraVe
        +Decimal giaMoiCaiSnapshot
        +String trangThai
    }

    class LichSuBaoTri {
        +int id
        +int trangPhucId
        +int nguoiGhiNhanId
        +String moTaLoi
        +DateTime ngayGhiNhan
        +String trangThaiSuaChua
        +Decimal chiPhiBaoTri
        +DateTime duKienHoanTat
        +DateTime ngayHoanTatThucTe
    }

    class CauHinhHeThong {
        +int id
        +Decimal tiLeCocPercent
        +Decimal tiLePhiPhatMoiGio
        +int gioChapNhan
        +DateTime ngayHieuLuc
        +int nguoiCapNhatId
    }

    class DatabaseDao {
        <<interface>>
        +save(entity Object) bool
        +findById(id int) Object
        +update(entity Object) bool
        +softDelete(id int) bool
        +findAll(filters Map) List
    }

    ' Quan hệ
    VaiTro "1" --> "0..*" NguoiDung : cấp quyền cho
    NguoiDung "1" --> "0..*" PhieuThue : lập
    KhachHang "1" --> "0..*" PhieuThue : có
    LoaiTrangPhuc "1" --> "0..*" MauTrangPhuc : phân loại
    MauTrangPhuc "1" --> "1..*" TrangPhucVatLy : gồm các item
    PhieuThue "1" *-- "1..*" ChiTietPhieuThue : chứa
    PhieuThue "1" *-- "0..*" ChiTietPhucKien : chứa
    TrangPhucVatLy "1" --> "0..*" ChiTietPhieuThue : trong phiếu
    TrangPhucVatLy "1" --> "0..*" LichSuBaoTri : có lịch sử
    PhucKien "1" --> "0..*" ChiTietPhucKien : trong phiếu
    TrangPhucVatLy --> TrangThaiItem : trạng thái

    DatabaseDao <|.. PhieuThue : implements
    DatabaseDao <|.. TrangPhucVatLy : implements
    DatabaseDao <|.. KhachHang : implements
```

---

## PHẦN VI — ERD (ENTITY RELATIONSHIP DIAGRAM)

```mermaid
erDiagram

    VaiTro {
        INT id PK
        VARCHAR(50) tenVaiTro "UNIQUE NOT NULL"
        VARCHAR(255) moTa
        TEXT danhSachQuyen "JSON array"
    }

    NguoiDung {
        INT id PK
        VARCHAR(50) tenDangNhap "UNIQUE NOT NULL"
        VARCHAR(255) matKhauHash "NOT NULL - BCrypt"
        VARCHAR(100) email "UNIQUE"
        INT vaiTroId FK
        BOOLEAN kichHoat "DEFAULT TRUE"
        DATETIME thoiGianTao "DEFAULT NOW()"
    }

    CauHinhHeThong {
        INT id PK
        DECIMAL tiLeCocPercent "NOT NULL"
        DECIMAL tiLePhiPhatMoiGio "NOT NULL"
        INT gioChapNhan "NOT NULL DEFAULT 1"
        DATETIME ngayHieuLuc "NOT NULL"
        INT nguoiCapNhatId FK
    }

    LoaiTrangPhuc {
        INT id PK
        VARCHAR(100) tenLoai "UNIQUE NOT NULL"
    }

    MauTrangPhuc {
        INT id PK
        INT loaiTrangPhucId FK
        VARCHAR(255) tenMau "NOT NULL"
        VARCHAR(500) hinhAnh
        DECIMAL giaThueCoban "NOT NULL > 0"
        DECIMAL giaTriDenBu "NOT NULL > 0"
    }

    TrangPhucVatLy {
        INT id PK
        INT mauTrangPhucId FK
        VARCHAR(50) barcode "UNIQUE NOT NULL - in barcode tag"
        VARCHAR(10) kichCo
        VARCHAR(50) mauSac
        VARCHAR(30) trangThai "SAN_SANG|DANG_THUE|CHO_KIEM_DINH|DANG_GIAT|DANG_SUA|HU_HONG"
        INT nguoiCapNhatId FK
    }

    PhucKien {
        INT id PK
        VARCHAR(100) tenPhucKien "UNIQUE NOT NULL"
        DECIMAL giaThue "DEFAULT 0"
        DECIMAL giaTriDenBu "NOT NULL"
        INT soLuongTon "NOT NULL >= 0"
        INT soLuongKhaDung "NOT NULL >= 0"
        BOOLEAN kichHoat "DEFAULT TRUE"
    }

    KhachHang {
        INT id PK
        VARCHAR(100) hoTen "NOT NULL"
        VARCHAR(15) soDienThoai "UNIQUE NOT NULL"
        VARCHAR(20) vneidNumber "UNIQUE - chi luu so, khong giu the"
        VARCHAR(255) diaChi
        BOOLEAN trongBlacklist "DEFAULT FALSE"
    }

    PhieuThue {
        INT id PK
        INT khachHangId FK
        INT lecTanId FK
        DATETIME thoiGianThue "NOT NULL"
        DATETIME duKienTra "NOT NULL > thoiGianThue"
        DATETIME thucTeTra "NULL khi dang thue"
        DECIMAL tienCoc "NOT NULL = sum replacement values"
        DECIMAL phiPhat "DEFAULT 0"
        DECIMAL tongTienThue "NOT NULL"
        DECIMAL tienTraLai "NULL khi chua tra"
        VARCHAR(20) trangThai "ACTIVE|COMPLETED|CANCELED"
        TEXT ghiChu
    }

    ChiTietPhieuThue {
        INT id PK
        INT phieuThueId FK
        INT trangPhucVatLyId FK
        DECIMAL giaThueSnapshot "NOT NULL - gia tai thoi diem checkout"
        DECIMAL phiDenBu "DEFAULT 0"
        VARCHAR(50) trangThaiTruocThue "NOT NULL"
        VARCHAR(50) trangThaiSauThue
        TEXT ghiChu
    }

    ChiTietPhucKien {
        INT id PK
        INT phieuThueId FK
        INT phucKienId FK
        INT soLuongYeuCau "NOT NULL > 0"
        INT soLuongTraVe "DEFAULT 0"
        DECIMAL giaMoiCaiSnapshot "NOT NULL - snapshot gia"
        VARCHAR(50) trangThai
    }

    LichSuBaoTri {
        INT id PK
        INT trangPhucId FK
        INT nguoiGhiNhanId FK
        VARCHAR(100) loaiLoi "NOT NULL"
        TEXT moTaChiTiet
        DECIMAL chiPhiBaoTri
        VARCHAR(50) trangThaiSuaChua "CHUA_XU_LY|DANG_SUA|HOAN_TAT|KHONG_SUA_DUOC"
        DATETIME ngayGhiNhan "NOT NULL"
        DATETIME duKienHoanTat
        DATETIME ngayHoanTatThucTe
    }

    ' Quan hệ
    VaiTro ||--o{ NguoiDung : "cấp quyền"
    NguoiDung ||--o{ CauHinhHeThong : "cập nhật"
    NguoiDung ||--o{ PhieuThue : "lập phiếu"
    NguoiDung ||--o{ TrangPhucVatLy : "cập nhật trạng thái"
    KhachHang ||--o{ PhieuThue : "thuê"
    LoaiTrangPhuc ||--o{ MauTrangPhuc : "gồm"
    MauTrangPhuc ||--o{ TrangPhucVatLy : "instance vật lý"
    PhieuThue ||--o{ ChiTietPhieuThue : "gồm"
    PhieuThue ||--o{ ChiTietPhucKien : "gồm"
    TrangPhucVatLy ||--o{ ChiTietPhieuThue : "trong"
    TrangPhucVatLy ||--o{ LichSuBaoTri : "có"
    PhucKien ||--o{ ChiTietPhucKien : "trong"
    NguoiDung ||--o{ LichSuBaoTri : "ghi nhận"
```

### Bảng Mô Tả Chi Tiết Thực Thể

#### Bảng NguoiDung
| Thuộc tính | Kiểu DL | Kích thước | Ràng buộc | Mô tả |
|-----------|---------|-----------|----------|-------|
| id | INT | 4 bytes | PK, AUTO_INCREMENT | Khóa chính |
| tenDangNhap | VARCHAR | max 50 bytes | UNIQUE, NOT NULL | 5-50 ký tự |
| matKhauHash | VARCHAR | 255 bytes | NOT NULL | BCrypt hash, không lưu plaintext |
| email | VARCHAR | 100 bytes | UNIQUE | Tùy chọn |
| vaiTroId | INT | 4 bytes | FK → VaiTro | NOT NULL |
| kichHoat | BOOLEAN | 1 bit | DEFAULT TRUE | Soft-delete |
| thoiGianTao | DATETIME | 8 bytes | DEFAULT NOW() | |

#### Bảng TrangPhucVatLy (Entity quan trọng nhất)
| Thuộc tính | Kiểu DL | Kích thước | Ràng buộc | Mô tả |
|-----------|---------|-----------|----------|-------|
| id | INT | 4 bytes | PK, AUTO_INCREMENT | Surrogate key nội bộ |
| mauTrangPhucId | INT | 4 bytes | FK → MauTrangPhuc | NOT NULL |
| barcode | VARCHAR | 50 bytes | UNIQUE, NOT NULL | Mã in trên thẻ tag (VD: NB-RED-001) |
| kichCo | VARCHAR | 10 bytes | | S, M, L, XL, Freesize |
| mauSac | VARCHAR | 50 bytes | | |
| trangThai | VARCHAR | 30 bytes | NOT NULL | Enum 6 giá trị |
| nguoiCapNhatId | INT | 4 bytes | FK → NguoiDung | Người đổi trạng thái cuối |

#### Bảng ChiTietPhieuThue (Bắt buộc snapshot)
| Thuộc tính | Kiểu DL | Kích thước | Ràng buộc | Mô tả |
|-----------|---------|-----------|----------|-------|
| id | INT | 4 bytes | PK, AUTO_INCREMENT | |
| phieuThueId | INT | 4 bytes | FK → PhieuThue | NOT NULL |
| trangPhucVatLyId | INT | 4 bytes | FK → TrangPhucVatLy | NOT NULL |
| **giaThueSnapshot** | DECIMAL(12,2) | 6 bytes | NOT NULL | **Giá tại thời điểm checkout — KHÔNG tham chiếu giá hiện tại** |
| phiDenBu | DECIMAL(12,2) | 6 bytes | DEFAULT 0 | Phí đền bù hư hỏng |

---

## PHẦN VII — SEQUENCE DIAGRAM

### SD01: Lập Phiếu Thuê (UC06)

```mermaid
sequenceDiagram
    autonumber
    actor LeTan as Nhân viên Lễ Tân
    participant View as UI / POS View
    participant Controller as RentalController
    participant Service as RentalService
    participant Dao as DatabaseDao
    participant DB as PostgreSQL

    LeTan ->> View: Nhập SĐT khách + quét barcode SP
    View ->> Controller: POST /api/rental/checkout {phone, barcodes[], phucKiens[]}

    Controller ->> Service: processCheckout(phone, barcodes, phucKiens)

    %% Bước 1: Tìm khách hàng
    Service ->> Dao: findKhachHangByPhone(phone)
    Dao ->> DB: SELECT * FROM KhachHang WHERE soDienThoai = ?
    DB -->> Dao: KhachHang entity
    Dao -->> Service: KhachHang object

    %% Bước 2: Kiểm tra blacklist
    alt Khách trong Blacklist
        Service -->> Controller: Error: BLACKLISTED_CUSTOMER
        Controller -->> View: 403 + cảnh báo đỏ
        View -->> LeTan: Yêu cầu xác nhận Quản lý
    end

    %% Bước 3: Kiểm tra trạng thái sản phẩm
    Service ->> Dao: checkItemsAvailability(barcodes)
    Dao ->> DB: SELECT id, trangThai FROM TrangPhucVatLy WHERE barcode IN (...)
    DB -->> Dao: List status
    Dao -->> Service: items list

    alt Có SP không phải SAN_SANG
        Service -->> Controller: Error: ITEM_NOT_AVAILABLE {barcode, currentStatus}
        Controller -->> View: 409 + chi tiết SP không khả dụng
    end

    %% Bước 4: Tính tiền cọc
    Service ->> Service: tinhTienCoc(items, phucKiens)\n= Σ(GiaTriDenBu)

    %% Bước 5: Tạo giao dịch (Transaction ACID)
    Service ->> Dao: beginTransaction()
    Dao ->> DB: BEGIN TRANSACTION

    Service ->> Dao: savePhieuThue(phieuThue)
    Dao ->> DB: INSERT INTO PhieuThue (...) VALUES (...)
    DB -->> Dao: phieuThueId = 42

    Service ->> Dao: saveChiTietPhieuThue(chiTietList, phieuThueId)
    Note over Dao,DB: INSERT với giaThueSnapshot = giá hiện tại<br/>Không dùng FK đến bảng giá
    Dao ->> DB: INSERT INTO ChiTietPhieuThue (giaThueSnapshot = ?)

    Service ->> Dao: updateItemsStatus(barcodes, 'DANG_THUE')
    Dao ->> DB: UPDATE TrangPhucVatLy SET trangThai = 'DANG_THUE' WHERE barcode IN (...)

    Service ->> Dao: decreasePhucKienStock(phucKiens)
    Dao ->> DB: UPDATE PhucKien SET soLuongKhaDung = soLuongKhaDung - ? WHERE id = ?

    Dao ->> DB: COMMIT
    DB -->> Dao: OK
    Dao -->> Service: Success

    Service -->> Controller: CheckoutResult{phieuThueId, tienCoc, chiTiet}
    Controller -->> View: 200 OK + JSON
    View -->> LeTan: Hiển thị hóa đơn, yêu cầu thu tiền cọc
```

---

### SD02: Nhận Trả Đồ (UC07)

```mermaid
sequenceDiagram
    autonumber
    actor LeTan as Nhân viên Lễ Tân
    participant View as UI View
    participant Controller as CheckinController
    participant Service as CheckinService
    participant Dao as DatabaseDao
    participant DB as PostgreSQL

    LeTan ->> View: Nhập mã phiếu thuê
    View ->> Controller: POST /api/rental/checkin/{phieuThueId}

    Controller ->> Service: processCheckin(phieuThueId, chiTietTra[])

    %% Lấy thông tin phiếu thuê
    Service ->> Dao: findPhieuThueById(phieuThueId)
    Dao ->> DB: SELECT * FROM PhieuThue WHERE id = ?
    DB -->> Dao: PhieuThue entity
    Dao -->> Service: PhieuThue object

    %% Tính phí quá hạn
    Service ->> Service: tinhPhiPhat(duKienTra, now, tienCuocHieuLuc)
    Note over Service: PhiPhat = TongTienThue × TiLe × SoGioTre<br/>Nếu SoGioTre > GioChapNhan

    %% Tính tiền hoàn trả
    Service ->> Service: tienTraLai = tienCoc - tongTienThue - phiPhat

    %% Transaction: cập nhật tất cả
    Service ->> Dao: beginTransaction()
    Dao ->> DB: BEGIN TRANSACTION

    Service ->> Dao: updatePhieuThue(id, thucTeTra, phiPhat, tienTraLai, 'COMPLETED')
    Dao ->> DB: UPDATE PhieuThue SET ...

    Service ->> Dao: updateItemsStatus(barcodes, 'CHO_KIEM_DINH')
    Dao ->> DB: UPDATE TrangPhucVatLy SET trangThai = 'CHO_KIEM_DINH' WHERE ...

    Service ->> Dao: returnPhucKienStock(phucKienTra[])
    Dao ->> DB: UPDATE PhucKien SET soLuongKhaDung = soLuongKhaDung + ? ...

    Dao ->> DB: COMMIT
    DB -->> Dao: OK

    Service -->> Controller: CheckinResult{tienTraLai, phiPhat, chiTiet}
    Controller -->> View: 200 OK
    View -->> LeTan: Hiển thị hóa đơn tất toán + số tiền hoàn trả
```

---

### SD03: Kiểm Định Sản Phẩm Sau Trả (UC09 + UC10 + UC11)

```mermaid
sequenceDiagram
    autonumber
    actor ThuKho as Nhân viên Thủ Kho
    participant View as UI Kho
    participant Controller as InventoryController
    participant Service as InventoryService
    participant Dao as DatabaseDao
    participant DB as PostgreSQL

    ThuKho ->> View: Xem danh sách SP trạng thái CHO_KIEM_DINH
    View ->> Controller: GET /api/items?status=CHO_KIEM_DINH
    Controller ->> Dao: findItemsByStatus('CHO_KIEM_DINH')
    Dao ->> DB: SELECT * FROM TrangPhucVatLy WHERE trangThai = 'CHO_KIEM_DINH'
    DB -->> Dao: List items
    Dao -->> Controller: items
    Controller -->> View: List SP cần kiểm định
    View -->> ThuKho: Hiển thị Kanban board

    ThuKho ->> View: Chọn SP, xác nhận kết quả kiểm định
    View ->> Controller: PATCH /api/items/{id}/state {newState, ghiChu}

    Controller ->> Service: updateItemState(itemId, newState, ghiChu, userId)

    Service ->> Dao: findItemById(itemId)
    Dao ->> DB: SELECT * FROM TrangPhucVatLy WHERE id = ?
    DB -->> Dao: Item entity
    Dao -->> Service: Item

    alt newState = SAN_SANG
        Service ->> Dao: updateItemStatus(itemId, 'SAN_SANG', userId)
        Dao ->> DB: UPDATE TrangPhucVatLy SET trangThai = 'SAN_SANG' ...
    else newState = DANG_GIAT
        Service ->> Dao: updateItemStatus(itemId, 'DANG_GIAT', userId)
        Dao ->> DB: UPDATE TrangPhucVatLy SET trangThai = 'DANG_GIAT' ...
    else newState = DANG_SUA (hư hỏng)
        Service ->> Dao: updateItemStatus(itemId, 'DANG_SUA', userId)
        Dao ->> DB: UPDATE TrangPhucVatLy SET trangThai = 'DANG_SUA' ...
        Service ->> Dao: saveLichSuBaoTri(itemId, ghiChu, userId)
        Dao ->> DB: INSERT INTO LichSuBaoTri (loaiLoi, moTaChiTiet, ...) VALUES (...)
    end

    DB -->> Dao: OK
    Dao -->> Service: Success
    Service -->> Controller: UpdateResult
    Controller -->> View: 200 OK
    View -->> ThuKho: Cập nhật trạng thái thành công
```

---

### SD04: Xem Báo Cáo Doanh Thu (UC15)

```mermaid
sequenceDiagram
    autonumber
    actor QuanLy as Quản lý Cửa hàng
    participant View as Dashboard UI
    participant Controller as ReportController
    participant Service as ReportService
    participant Dao as DatabaseDao
    participant DB as PostgreSQL

    QuanLy ->> View: Chọn khoảng thời gian báo cáo
    View ->> Controller: GET /api/reports/revenue?from=2025-01-01&to=2025-01-31

    Controller ->> Service: getRevenueReport(fromDate, toDate)

    Service ->> Dao: getTongDoanhThu(fromDate, toDate)
    Dao ->> DB: SELECT SUM(tongTienThue) FROM PhieuThue\nWHERE trangThai='COMPLETED'\nAND thoiGianThue BETWEEN ? AND ?
    DB -->> Dao: tongDoanhThu

    Service ->> Dao: getTopSanPhamTheoTanSuat(fromDate, toDate, limit=10)
    Dao ->> DB: SELECT m.tenMau, COUNT(*) as soLanThue\nFROM ChiTietPhieuThue ct\nJOIN TrangPhucVatLy tp ON ct.trangPhucVatLyId = tp.id\nJOIN MauTrangPhuc m ON tp.mauTrangPhucId = m.id\nJOIN PhieuThue pt ON ct.phieuThueId = pt.id\nWHERE pt.thoiGianThue BETWEEN ? AND ?\nGROUP BY m.id ORDER BY soLanThue DESC LIMIT 10
    DB -->> Dao: Top SP

    Service ->> Dao: getDoanhThuTheoNgay(fromDate, toDate)
    Dao ->> DB: SELECT DATE(thoiGianThue), SUM(tongTienThue)\nFROM PhieuThue WHERE trangThai='COMPLETED'\nGROUP BY DATE(thoiGianThue)
    DB -->> Dao: DoanhThu mỗi ngày

    Service -->> Controller: ReportData{tongDoanhThu, topSP, doanhThuNgay[]}
    Controller -->> View: 200 OK + JSON
    View -->> QuanLy: Dashboard với biểu đồ tròn + cột
```

---

## PHẦN VIII — MÁY TRẠNG THÁI SẢN PHẨM (FINITE STATE MACHINE)

```mermaid
stateDiagram-v2
    [*] --> SAN_SANG : Nhập kho (tạo barcode mới)

    SAN_SANG --> DANG_THUE : Lễ Tân lập phiếu thuê
    DANG_THUE --> CHO_KIEM_DINH : Lễ Tân nhận trả đồ từ khách

    CHO_KIEM_DINH --> SAN_SANG : Thủ Kho: kiểm định OK - sạch sẽ
    CHO_KIEM_DINH --> DANG_GIAT : Thủ Kho: đồ dơ - gửi giặt ủi
    CHO_KIEM_DINH --> DANG_SUA : Thủ Kho: hư hỏng - gửi sửa chữa

    DANG_GIAT --> SAN_SANG : Thủ Kho: nhận lại sau giặt
    DANG_SUA --> SAN_SANG : Thủ Kho: sửa xong - treo lên kệ
    DANG_SUA --> HU_HONG : Quản Lý: không thể sửa - thanh lý

    HU_HONG --> [*] : Đã loại khỏi kho
```

---

## PHẦN IX — BIỂU ĐỒ HOẠT ĐỘNG (ACTIVITY DIAGRAM)

### AD01: Quy Trình Lập Phiếu Thuê

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Lễ tân nhập SĐT khách hàng]
    B --> C{Khách hàng\nđã có hồ sơ?}
    C -- Không --> D[Tạo mới hồ sơ KH\nnhập họ tên, VNeID]
    C -- Có --> E{Khách trong\nBlacklist?}
    D --> E
    E -- Có --> F[Hiển thị cảnh báo đỏ\nYêu cầu Quản lý xác nhận]
    E -- Không --> G[Quét barcode trang phục]
    F --> G
    G --> H{Trang phục\nSAN_SANG?}
    H -- Không --> I[Hiển thị cảnh báo\nTrạng thái hiện tại]
    I --> G
    H -- Có --> J[Thêm vào giỏ\nLưu giaThueSnapshot]
    J --> K{Thêm phụ\nkiện?}
    K -- Có --> L[Chọn phụ kiện + số lượng]
    L --> M{Còn đủ\ntồn kho?}
    M -- Không --> N[Thông báo thiếu hàng]
    N --> L
    M -- Có --> O[Thêm phụ kiện vào phiếu]
    O --> K
    K -- Không --> P[Hệ thống tính tiền cọc\n= ΣGiaTriDenBu]
    P --> Q[Lễ tân nhập giờ dự kiến trả]
    Q --> R[Thu tiền cọc]
    R --> S{Xác nhận\ntạo phiếu?}
    S -- Hủy --> T([Kết thúc - Hủy])
    S -- Xác nhận --> U[BEGIN TRANSACTION]
    U --> V[INSERT PhieuThue]
    V --> W[INSERT ChiTietPhieuThue\nvới snapshot giá]
    W --> X[UPDATE TrangPhucVatLy\nSAN_SANG → DANG_THUE]
    X --> Y[UPDATE PhucKien\ngiảm soLuongKhaDung]
    Y --> Z{Transaction\nthành công?}
    Z -- Lỗi --> AA[ROLLBACK\nHiển thị lỗi]
    AA --> T
    Z -- OK --> AB[COMMIT\nIn hóa đơn]
    AB --> AC([Kết thúc - Thành công])
```

---

### AD02: Quy Trình Nhận Trả Đồ

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Lễ tân nhập mã phiếu thuê]
    B --> C[Hệ thống tải checklist\nSP + phụ kiện cần trả]
    C --> D[Lễ tân đối chiếu vật lý\nvới danh sách]
    D --> E{Thiếu phụ kiện?}
    E -- Có --> F[Ghi nhận số lượng thiếu\nTính phí đền bù]
    F --> G{Trả trễ hơn\ngiờ cho phép?}
    E -- Không --> G
    G -- Có --> H[Tính phí quá hạn\nPhiPhat = Fee × Rate × Hours]
    H --> I[Tính tổng hóa đơn]
    G -- Không --> I
    I --> J[TienTraLai = Cọc - PhiThue - PhiPhat]
    J --> K[Hiển thị hóa đơn tất toán\ncho khách xem]
    K --> L{Khách đồng ý?}
    L -- Không --> M[Giải thích, điều chỉnh\nnếu cần]
    M --> K
    L -- Có --> N[BEGIN TRANSACTION]
    N --> O[UPDATE PhieuThue\n→ COMPLETED]
    O --> P[UPDATE TrangPhucVatLy\n→ CHO_KIEM_DINH]
    P --> Q[UPDATE PhucKien\ntồn kho +số lượng trả]
    Q --> R{Transaction OK?}
    R -- Lỗi --> S[ROLLBACK + báo lỗi]
    S --> T([Kết thúc - Lỗi])
    R -- OK --> U[COMMIT\nHoàn tiền cọc cho khách]
    U --> V([Kết thúc - Thành công])
```

---

### AD03: Quy Trình Kiểm Định Và Bảo Trì Kho

```mermaid
flowchart TD
    A([Bắt đầu]) --> B[Thủ kho xem Kanban\nSP ở trạng thái CHO_KIEM_DINH]
    B --> C[Chọn 1 sản phẩm để kiểm định]
    C --> D{Đánh giá\ntình trạng?}
    D -- Sạch sẽ OK --> E[Cập nhật → SAN_SANG\nTreo lên kệ]
    D -- Dơ / cần giặt --> F[Cập nhật → DANG_GIAT\nGửi đến tiệm giặt]
    D -- Hư hỏng --> G[Cập nhật → DANG_SUA\nGhi nhận loại lỗi chi tiết\nINSERT LichSuBaoTri]
    E --> H{Còn SP\nCHO_KIEM_DINH?}
    F --> H
    G --> I{Có thể\nsửa được?}
    I -- Có --> J[Gửi sửa chữa\nCập nhật DuKienHoanTat]
    I -- Không --> K[Cập nhật → HU_HONG\nBáo Quản lý thanh lý]
    J --> L[Nhận lại sau sửa\nCập nhật → SAN_SANG]
    L --> H
    K --> H
    H -- Còn --> C
    H -- Hết --> M([Kết thúc])
```

---

## PHẦN X — THUẬT TOÁN CỐT LÕI (PSEUDOCODE)

### Algorithm 1: Tính Tiền Cọc Bắt Buộc

```java
// Tại RentalService.java
public BigDecimal tinhTienCoc(
    List<TrangPhucVatLy> danhSachSP,
    List<ChiTietPhucKienRequest> danhSachPhucKien
) {
    BigDecimal tongCoc = BigDecimal.ZERO;

    // 1. Cộng giá trị đền bù của từng bộ trang phục
    for (TrangPhucVatLy sp : danhSachSP) {
        BigDecimal giaTriDenBu = sp.getMauTrangPhuc().getGiaTriDenBu();
        tongCoc = tongCoc.add(giaTriDenBu);
    }

    // 2. Cộng giá trị đền bù của phụ kiện × số lượng
    for (ChiTietPhucKienRequest pk : danhSachPhucKien) {
        BigDecimal giaTriMoiCai = pk.getPhucKien().getGiaTriDenBu();
        int soLuong = pk.getSoLuongYeuCau();
        tongCoc = tongCoc.add(giaTriMoiCai.multiply(BigDecimal.valueOf(soLuong)));
    }

    return tongCoc; // = 100% tổng giá trị có thể đền bù
}
```

### Algorithm 2: Tính Phí Phạt Quá Hạn

```java
// Quy định phạt:
// - Miễn phí nếu trả trong vòng gioChapNhan (lấy từ CauHinhHeThong)
// - Phạt theo mỗi giờ trễ: TongTienThue × TiLePhiPhat × SoGioTre
// - Phí phạt tối đa = TienCoc (không phạt quá số cọc đã giữ)

public BigDecimal tinhPhiPhat(
    LocalDateTime duKienTra,
    LocalDateTime thucTeTra,
    BigDecimal tongTienThue,
    CauHinhHeThong cauHinh
) {
    // Nếu trả đúng hạn hoặc trong thời gian châm chước
    LocalDateTime hanChamNhuoc = duKienTra.plusHours(cauHinh.getGioChapNhan());
    if (!thucTeTra.isAfter(hanChamNhuoc)) {
        return BigDecimal.ZERO;
    }

    // Số giờ trễ thực tế (tính từ giờ hết hạn, không phải giờ dự kiến)
    long soGioTre = ChronoUnit.HOURS.between(duKienTra, thucTeTra);

    // Tính phí phạt
    BigDecimal tiLePhiPhat = cauHinh.getTiLePhiPhatMoiGio(); // VD: 0.10 = 10%/giờ
    BigDecimal phiPhat = tongTienThue
        .multiply(tiLePhiPhat)
        .multiply(BigDecimal.valueOf(soGioTre));

    // Giới hạn tối đa = 100% tiền thuê (không vượt quá cọc)
    BigDecimal phiPhatToiDa = tongTienThue;
    if (phiPhat.compareTo(phiPhatToiDa) > 0) {
        return phiPhatToiDa;
    }

    return phiPhat;
}
```

### Algorithm 3: Transaction Lập Phiếu (Defensive Programming)

```java
// Bắt buộc dùng @Transactional để đảm bảo ACID
@Transactional(rollbackFor = Exception.class)
public PhieuThueResponse taoPhieuThue(CheckoutRequest request) throws Exception {

    // Validate tất cả trước khi ghi DB
    KhachHang kh = khachHangDao.findByPhone(request.getSoDienThoai())
        .orElseThrow(() -> new KhachHangNotFoundException());

    List<TrangPhucVatLy> items = trangPhucDao.findByBarcodes(request.getBarcodes());

    // Kiểm tra tất cả phải SAN_SANG
    items.forEach(item -> {
        if (!TrangThaiItem.SAN_SANG.equals(item.getTrangThai())) {
            throw new ItemNotAvailableException(item.getBarcode(), item.getTrangThai());
        }
    });

    // Tạo phiếu thuê
    PhieuThue phieu = new PhieuThue();
    phieu.setKhachHangId(kh.getId());
    phieu.setLecTanId(SecurityContext.getCurrentUserId());
    phieu.setThoiGianThue(LocalDateTime.now());
    phieu.setDuKienTra(request.getDuKienTra());
    phieu.setTienCoc(tinhTienCoc(items, request.getPhucKiens()));
    phieu.setTrangThai("ACTIVE");
    phieuThueDao.save(phieu);

    // Lưu chi tiết với SNAPSHOT GIÁ
    items.forEach(item -> {
        ChiTietPhieuThue ct = new ChiTietPhieuThue();
        ct.setPhieuThueId(phieu.getId());
        ct.setTrangPhucVatLyId(item.getId());
        ct.setGiaThueSnapshot(item.getMauTrangPhuc().getGiaThueCoban()); // SNAPSHOT!
        ct.setTrangThaiTruocThue(item.getTrangThai().name());
        chiTietDao.save(ct);
    });

    // Cập nhật trạng thái kho
    trangPhucDao.updateStatus(
        items.stream().map(TrangPhucVatLy::getId).collect(toList()),
        TrangThaiItem.DANG_THUE
    );

    // Transaction tự COMMIT khi method kết thúc bình thường
    // Tự ROLLBACK nếu bất kỳ Exception nào được throw

    return buildResponse(phieu);
}
```

---

## PHẦN XI — KẾ HOẠCH KIỂM THỬ (TEST PLAN)

### Test Cases Ưu Tiên Cao

| Mã TC | Tên Test Case | Phương pháp | Dữ liệu đầu vào | Kết quả mong đợi |
|-------|-------------|------------|----------------|----------------|
| TC01 | Lập phiếu SP đang được thuê | Black-box | Barcode của SP có trạng thái DANG_THUE | Từ chối, hiển thị cảnh báo trạng thái |
| TC02 | Thay đổi giá không ảnh hưởng HĐ cũ | Black-box | Đổi giá SP → xem lại hóa đơn cũ | giaThueSnapshot trong HĐ cũ không đổi |
| TC03 | Tính phí phạt quá hạn | White-box | trả trễ 3 giờ, giờ châm chước = 1 | phiPhat = tongThue × 10% × 3 |
| TC04 | Transaction rollback khi lỗi | White-box | Giả lập lỗi DB giữa chừng | Không có dữ liệu nào được ghi vào DB |
| TC05 | Lễ tân không xem được doanh thu | Black-box | Đăng nhập Lễ tân, truy cập /reports | 403 Forbidden |
| TC06 | Tính tiền cọc = 100% đền bù | White-box | SP đền bù 500k + phụ kiện 150k | Cọc = 650k |

---

## PHẦN XII — TÓM TẮT KIẾN TRÚC VÀ DEMO GUIDE

### Modules Demo Cần Xây Dựng (Ưu tiên cao → thấp)

| # | Module | Chức năng demo | Actor | Độ ưu tiên |
|---|--------|---------------|-------|-----------|
| 1 | **Đăng nhập + RBAC** | 3 tài khoản khác nhau, màn hình khác nhau | Tất cả | 🔴 Cao |
| 2 | **POS Lập phiếu thuê** | Quét barcode, tính cọc, in hóa đơn | Lễ tân | 🔴 Cao |
| 3 | **Check-in Nhận trả đồ** | Tính phí trễ, hoàn cọc | Lễ tân | 🔴 Cao |
| 4 | **Kanban Kho** | Chuyển trạng thái SP vật lý | Thủ kho | 🟡 Trung |
| 5 | **Quản lý danh mục** | CRUD MauTrangPhuc + TrangPhucVatLy | Quản lý | 🟡 Trung |
| 6 | **Dashboard báo cáo** | Biểu đồ doanh thu, top SP | Quản lý | 🟡 Trung |
| 7 | **Quản lý KH** | Blacklist, lịch sử thuê | Lễ tân | 🟢 Thấp |
| 8 | **Cấu hình hệ thống** | Đổi giá, tỉ lệ phạt | Quản lý | 🟢 Thấp |

### Tech Stack Đề Xuất Cho Demo

```
Frontend : React.js + TailwindCSS + Chart.js
Backend  : Spring Boot (Java) / Node.js Express
Database : PostgreSQL / MySQL
ORM      : Spring Data JPA / Sequelize
Auth     : JWT Token + BCrypt
Build    : Maven / npm
```

---

*Tài liệu được biên soạn dựa trên phân tích lỗi thiết kế hiện tại kết hợp nguyên lý Kỹ nghệ Phần mềm (Pressman, Sommerville) và yêu cầu học phần.*
