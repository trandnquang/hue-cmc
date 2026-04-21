# CLASS DIAGRAM & DOMAIN MODEL

## 1. Sơ đồ Lớp (Class Diagram)

Sơ đồ dưới đây được chuẩn hóa theo UML 2.5, định nghĩa rõ ràng Access Modifiers (`-` private, `+` public), Data Types và Multiplicity.

```mermaid
classDiagram
    direction TB

    %% ENUMS
    class Role {
        <<enumeration>>
        LETAN
        THUKHO
        QUANLY
    }
    class ItemState {
        <<enumeration>>
        %% [SRS GA-06] 6-state FSM — DO NOT COLLAPSE
        IN_STORE
        RENTED
        AWAITING_INSPECTION
        WASHING
        UNDER_REPAIR
        DAMAGED
    }
    class OrderStatus {
        <<enumeration>>
        ACTIVE
        COMPLETED
        CANCELLED
        %% [TH-3 Fix] Non-paying customer lifecycle states
        FORCE_CLOSED
        UNSETTLED_DEBT
    }
    class ReturnState {
        <<enumeration>>
        NORMAL
        DAMAGED
        LOST
        %% LATE đã bị xóa — trễ hạn là thuộc tính PHIEU_THUE, tính bởi SettlementEngine
    }

    %% CLASSES
    class NhanVien {
        -String id
        -String hoTen
        -String username
        -String passwordHash
        -Role role
        -boolean isActive
        -boolean isDeleted
        -int failedAttempts
        -LocalDateTime lockUntil
        +login(String user, String pass) boolean
        +doiMatKhau(String newPass) void
        +phongToaTaiKhoan() void
        +tangFailedAttempts() void
        +resetFailedAttempts() void
        +isBiKhoa() boolean
    }

    class KhachHang {
        -String id
        -String hoTen
        -String soDienThoai
        -String cccdText
        -int diemUyTin
        -boolean isBlacklisted
        -String blacklistReason
        -LocalDateTime blacklistedAt
        -String blacklistedBy
        +kiemTraHopLe() boolean
        +capNhatUyTin(int diem) void
        +duaVaoBlacklist(String lyDo, String managerId) void
        +goBlacklist(String lyDo, String managerId) void
    }

    class MauTrangPhuc {
        -String id
        -String tenMau
        -String phanLoai
        -BigDecimal giaThue
        -BigDecimal giaTriTaiSan
        -boolean isDeleted
        +capNhatGia(BigDecimal thue, BigDecimal coc) void
        +softDelete() void
    }

    class TrangPhucVatLy {
        -String barcodeId
        -String kichCo
        -ItemState trangThai
        -String ghiChuLoi
        +chuyenTrangThai(ItemState newState) void
        +ghiNhanLoiThuCong(String moTa) void
        +isAvailable() boolean
    }

    class PhuKien {
        %% [SRS GA-08] Accessories are quantity-managed, NOT barcode-tracked
        -String id
        -String tenPhuKien
        -BigDecimal giaThue
        -BigDecimal giaTriTaiSan
        -int soLuongTon
        -int version
        -boolean isDeleted
        +xuat(int soLuong) void
        +nhap(int soLuong) void
        +isAvailable(int soLuong) boolean
    }

    class ChiTietPhuKienPhieuThue {
        %% [TH-2 Fix] Partial Return Schema — replaces single ReturnState enum
        %% DB CHECK: slTraBt + slTraHuHong + slMat = soLuong (enforced on COMPLETED)
        -BigDecimal giaThueSnapshot
        -BigDecimal giaCocSnapshot
        -int soLuong
        -int slTraBt
        -int slTraHuHong
        -int slMat
        -BigDecimal phiDenBuHuHong
        -BigDecimal phiDenBuMat
    }

    class SettlementCalculationEngine {
        %% [Activity Bottleneck] Isolated Strategy — enables unit testing of financial formulas
        +tinhPhiQuaHan(PhieuThue phieu, DateTime traThucTe) BigDecimal
        +tinhPhiDenBu(List~ChiTietPhieuThue~ details) BigDecimal
        +tinhTatToan(BigDecimal tongCoc, BigDecimal tongChiPhi) BigDecimal
    }

    class CauHinhHeThong {
        %% [SRS] Immutable config store — financial parameters managed by QUANLY only
        -String id
        -String tenThamSo
        -BigDecimal giaTri
        -String moTa
        -DateTime capNhatLuc
        +layGiaTri(String tenThamSo) BigDecimal
    }

    class PhieuThue {
        -String id
        -DateTime ngayTao
        -DateTime ngayTraDuKien
        -DateTime ngayTraThucTe
        -BigDecimal tongTienCoc
        -BigDecimal tongTienThue
        -BigDecimal tongPhiPhat
        -BigDecimal duNo
        -OrderStatus trangThai
        -String lyDoHuy
        +tinhTongTien() BigDecimal
        +tinhPhiTraTre() BigDecimal
        +tatToanGiaoDich() BigDecimal
        +huyPhieu(String lyDo) void
        +forceClose(BigDecimal soTienNguoiNo) void
    }

    class ChiTietPhieuThue {
        -BigDecimal giaThueSnapshot
        -BigDecimal giaCocSnapshot
        -String tinhTrangTruocThue       %% [FR-04-03] Nullable. Ghi chú trạng thái trước khi giao khách
        -ReturnState tinhTrangTra
        -BigDecimal phiDenBu
        +ghiNhanKiemDinhTra(ReturnState state, BigDecimal phi) void
        +tinhTongPhat() BigDecimal
    }

    class LichSuThanhToan {
        %% [TH-1 Fix] Immutable payment ledger — enables End-of-Day Reconciliation
        -String id
        -String loaiGiaoDich
        -String phuongThuc
        -BigDecimal soTien
        -String ghiChu
        -DateTime thoiGian
    }

    %% RELATIONSHIPS
    NhanVien "1" -- "*" PhieuThue : lap phieu >
    KhachHang "1" -- "*" PhieuThue : thuc hien >
    MauTrangPhuc "1" *-- "1..*" TrangPhucVatLy : chua (Composition) >
    PhieuThue "1" *-- "1..*" ChiTietPhieuThue : bao gom (Composition) >
    TrangPhucVatLy "1" -- "*" ChiTietPhieuThue : nam trong >
    PhieuThue "1" *-- "0..*" ChiTietPhuKienPhieuThue : bao gom phu kien >
    PhuKien "1" -- "*" ChiTietPhuKienPhieuThue : duoc thue >
    PhieuThue "1" *-- "0..*" LichSuThanhToan : co giao dich >
    NhanVien "1" -- "*" LichSuThanhToan : thuc hien >
    PhieuThue ..> SettlementCalculationEngine : su dung >
    SettlementCalculationEngine ..> CauHinhHeThong : doc tham so tai chinh >

    %% DEPENDENCIES TO ENUMS
    NhanVien ..> Role
    TrangPhucVatLy ..> ItemState
    PhieuThue ..> OrderStatus
    ChiTietPhieuThue ..> ReturnState
    %% ChiTietPhuKienPhieuThue no longer depends on ReturnState — uses int columns instead
```

---

## 2. Mô tả Trách nhiệm Core Classes (Class Responsibilities)

Để đảm bảo các lập trình viên (Coders) ở giai đoạn Implementation không viết logic sai lệch, dưới đây là đặc tả trách nhiệm và quy tắc thiết kế (Design Rules) cho từng Class:

| Tên Class                        | Trách nhiệm cốt lõi (Core Responsibilities)                                                                                                    | Ghi chú Kỹ thuật (Tech Lead Note)                                                                                                                                                                                                  |
| :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`NhanVien`**                   | Lưu trữ thông tin tài khoản nhân sự. Xử lý chứng thực bảo mật (Authentication) và vai trò (Authorization).                                     | Thuộc tính `passwordHash` bắt buộc dùng thuật toán Bcrypt. Tuyệt đối không có phương thức `getPassword()`.                                                                                                                         |
| **`KhachHang`**                  | Lưu trữ định danh dạng text (trích xuất từ thẻ CCCD). Đánh giá độ tin cậy của khách hàng qua hệ thống điểm số.                                 | Phương thức `kiemTraHopLe()` sẽ ném exception nếu `isBlacklisted == true`, ngăn chặn Lễ tân tạo đơn cho khách hàng Boom đồ.                                                                                                        |
| **`MauTrangPhuc`**               | Catalog gốc của sản phẩm. Quản lý giá cả kinh doanh (giá thuê, giá gốc tài sản dùng để tính cọc).                                              | Áp dụng **Soft-Delete** (`isDeleted = true`) thay vì xóa vật lý, để không làm gãy các `ChiTietPhieuThue` trong lịch sử.                                                                                                            |
| **`TrangPhucVatLy`**             | Định danh từng mảnh y phục vật lý cụ thể (Identity). Chịu trách nhiệm quản lý **máy trạng thái 6 bước** (FSM GA-06).                           | `isAvailable()` chỉ trả về `true` khi state == `IN_STORE`. **6 states:** `IN_STORE → RENTED → AWAITING_INSPECTION → WASHING / UNDER_REPAIR → IN_STORE` hoặc `→ DAMAGED` (terminal).                                               |
| **`PhuKien`**                    | Quản lý tồn kho phụ kiện (mấn, quạt, thắt lưng) theo **số lượng (quantity)**, không theo barcode từng cái. [SRS GA-08]                         | **Tuyệt đối không** ánh xạ phụ kiện sang `TrangPhucVatLy`. Lý do: 1 mấn không có định danh vật lý riêng. Dùng `soLuongTon` làm semaphore kiểm soát.                                                                              |
| **`ChiTietPhuKienPhieuThue`**    | Bảng trung gian ghi nhận phụ kiện đã xuất theo từng Phiếu thuê. Lưu Snapshot giá và số lượng.                                                   | Áp dụng Snapshot Pattern tương tự `ChiTietPhieuThue`. Cột `soLuong` cho phép thuê nhiều đơn vị cùng loại phụ kiện.                                                                                                                 |
| **`PhieuThue`**                  | (Aggregate Root) Đại diện cho một giao dịch, quản lý vòng đời thuê và dòng tiền tổng.                                                          | Tất cả phép tính tiền phải dùng kiểu dữ liệu `BigDecimal` để tránh sai số dấu phẩy động.                                                                                                                                           |
| **`ChiTietPhieuThue`**           | Lưu liên kết giữa Đơn hàng và Vật phẩm barcode. Lưu cấu hình giá tại thời điểm giao dịch (Snapshot Pattern).                                   | `giaThueSnapshot` và `giaCocSnapshot` copy từ `MauTrangPhuc` tại lúc thuê. Giá gốc thay đổi sau không ảnh hưởng đơn cũ.                                                                                                            |
| **`SettlementCalculationEngine`**| Strategy tính toán tài chính độc lập, tách khỏi Controller. Bắt buộc khi có logic phức tạp (phí luỹ tiến, đền bù).                             | **Tách biệt hoàn toàn** khỏi HTTP layer. Toàn bộ input là Value Object, không có side-effect → 100% unit-testable (White-box). Thể hiện **Activity Bottleneck BA-03**.                                                              |
| **`CauHinhHeThong`**             | Kho lưu trữ tham số tài chính bất biến (hệ số phạt, % cọc) do Quản lý cấu hình. [SRS non-functional req]                                       | Không có cột auto-update. Mọi thay đổi tạo bản ghi mới (append-only) để có audit trail đầy đủ. Chỉ role `QUANLY` mới được ghi.                                                                                                     |

---

## 3. Bảng Ánh xạ Thuật ngữ (Terminology Mapping)

> **Nguyên tắc ngôn ngữ:** Vietnamese = SRS/UCD authority. English = Code artifacts (Class/ERD/DB).

| Tiếng Việt (SRS)    | English (Code)          | Ý nghĩa Nghiệp vụ                                      |
| :------------------ | :---------------------- | :----------------------------------------------------- |
| `SAN_SANG`          | `IN_STORE`              | Đồ sẵn sàng cho thuê tại kho                          |
| `DANG_THUE`         | `RENTED`                | Đồ đang ở tay khách hàng                              |
| `CHO_KIEM_DINH`     | `AWAITING_INSPECTION`   | Đồ vừa được trả, chờ Thủ kho kiểm tra                 |
| `DANG_GIAT`         | `WASHING`               | Đồ đang trong quá trình giặt/ủi                       |
| `DANG_SUA`          | `UNDER_REPAIR`          | Đồ đang được sửa chữa (may vá, bổ sung)               |
| `HU_HONG`           | `DAMAGED`               | Trạng thái cuối — đồ hư/mất, không còn lưu hành       |
