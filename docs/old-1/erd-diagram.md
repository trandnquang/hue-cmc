# ENTITY RELATIONSHIP DIAGRAM (ERD) & DATABASE SCHEMA

## 1. Sơ đồ Thực thể Liên kết (ERD)

Sơ đồ sử dụng cú pháp Crow's Foot. Chú ý các bảng `CHI_TIET_PHIEU_THUE` đóng vai trò là bảng trung gian (Junction Table) giải quyết mối quan hệ n-n giữa Giao dịch và Tài sản vật lý.

```mermaid
erDiagram
    %% Relationships
    NHAN_VIEN ||--o{ PHIEU_THUE : "lap_phieu"
    NHAN_VIEN ||--|{ LICH_SU_MAT_KHAU : "co_lich_su"
    NHAN_VIEN ||--o{ KHACH_HANG : "blacklist_by"
    KHACH_HANG ||--o{ PHIEU_THUE : "thuc_hien"
    MAU_TRANG_PHUC ||--|{ TRANG_PHUC_VAT_LY : "dinh_nghia"
    PHIEU_THUE ||--|{ CHI_TIET_PHIEU_THUE : "bao_gom"
    TRANG_PHUC_VAT_LY ||--o{ CHI_TIET_PHIEU_THUE : "nam_trong"
    TRANG_PHUC_VAT_LY ||--o{ LICH_SU_BAO_TRI : "co_lich_su"
    NHAN_VIEN ||--o{ LICH_SU_BAO_TRI : "xu_ly"
    PHU_KIEN ||--o{ CHI_TIET_PHU_KIEN_PHIEU_THUE : "duoc_thue"
    PHIEU_THUE ||--o{ CHI_TIET_PHU_KIEN_PHIEU_THUE : "bao_gom_phu_kien"
    %% [TH-1] Payment tracking — required for End-of-Day Reconciliation
    PHIEU_THUE ||--o{ LICH_SU_THANH_TOAN : "co_giao_dich"
    NHAN_VIEN ||--o{ CAU_HINH_HE_THONG : "cap_nhat_cau_hinh"
    NHAN_VIEN ||--o{ LICH_SU_THANH_TOAN : "thuc_hien_giao_dich"

    %% Tables
    NHAN_VIEN {
        uuid id PK
        varchar username "UNIQUE, INDEX"
        varchar password_hash
        varchar ho_ten
        varchar role "LETAN, THUKHO, QUANLY"
        boolean is_active "Trạng thái hoạt động nghiệp vụ (chưa nghỉ việc)"
        boolean is_deleted "Soft-delete flag. Default: false"
        integer failed_attempts "Default: 0 — Đếm số lần nhập sai mật khẩu liên tiếp"
        timestamp lock_until "Nullable — Null = không bị khóa. Khóa đến thời điểm này nếu failedAttempts >= 5"
    }

    LICH_SU_MAT_KHAU {
        uuid id PK
        uuid nhan_vien_id FK
        varchar password_hash "BCrypt hash của mật khẩu cũ"
        timestamp doi_luc "Thời điểm thay đổi"
    }

    KHACH_HANG {
        uuid id PK
        varchar so_dien_thoai "UNIQUE, INDEX"
        varchar ho_ten
        varchar cccd_text "Mã hóa AES-256"
        integer diem_uy_tin "Default: 100"
        boolean is_blacklisted "Default: false"
        text blacklist_reason "Nullable — Lý do blacklist, bắt buộc khi is_blacklisted = true"
        timestamp blacklisted_at "Nullable — Thời điểm blacklist"
        uuid blacklisted_by FK "Nullable — NHAN_VIEN.id của QUANLY thực hiện"
}

    MAU_TRANG_PHUC {
        uuid id PK
        varchar ten_mau
        varchar phan_loai "NHAT_BINH, AO_TAC, PHU_KIEN"
        decimal gia_thue "Precision: 10,2"
        decimal gia_tri_tai_san "Precision: 10,2"
        boolean is_deleted "Cờ Soft-delete"
    }

    TRANG_PHUC_VAT_LY {
        varchar barcode_id PK "INDEX"
        uuid mau_trang_phuc_id FK
        varchar kich_co
        varchar trang_thai "IN_STORE|RENTED|AWAITING_INSPECTION|WASHING|UNDER_REPAIR|DAMAGED"
        text ghi_chu_loi
    }

    PHIEU_THUE {
        uuid id PK
        uuid khach_hang_id FK
        uuid nhan_vien_id FK
        timestamp ngay_tao "Default: CURRENT_TIMESTAMP"
        timestamp ngay_tra_du_kien
        timestamp ngay_tra_thuc_te "Nullable"
        decimal tong_tien_coc
        decimal tong_tien_thue
        decimal tong_phi_phat
        decimal du_no "Nullable — [TH-3] Số tiền khách còn thiếu khi FORCE_CLOSED"
        varchar trang_thai "ACTIVE|COMPLETED|CANCELLED|FORCE_CLOSED|UNSETTLED_DEBT"
        text ly_do_huy "Nullable — lý do khi CANCELLED hoặc FORCE_CLOSED"
    }

    CHI_TIET_PHIEU_THUE {
        uuid phieu_thue_id PK, FK
        varchar barcode_id PK, FK
        decimal gia_thue_snapshot
        decimal gia_coc_snapshot
        text tinh_trang_truoc_thue "Nullable — Ghi chú tình trạng vật lý TẠI THỜI ĐIỂM GIAO. Null = bình thường"
        varchar tinh_trang_tra "NORMAL | DAMAGED | LOST — Nullable cho đến khi check-in"
        decimal phi_den_bu "Nullable"
    }

    LICH_SU_BAO_TRI {
        uuid id PK
        varchar barcode_id FK
        uuid nhan_vien_id FK
        timestamp ngay_bat_dau
        timestamp ngay_du_kien_hoan_tat "Nullable — ước tính thời gian sửa xong"
        timestamp ngay_hoan_tat "Nullable — Null nếu chưa xong"
        varchar mo_ta_loi
        varchar hanh_dong "GIAT_UI, SUA_CHUA, BO_MAU"
        decimal chi_phi_uoc_tinh "Nullable — Chi phí dự kiến sửa"
    }

    PHU_KIEN {
        uuid id PK
        varchar ten_phu_kien
        varchar phan_loai "MAN, THAT_LUNG, QUAT, KHAC"
        decimal gia_thue "Precision: 10,2"
        decimal gia_tri_tai_san "Precision: 10,2"
        integer so_luong_ton "Quản lý theo số lượng, KHÔNG theo barcode"
        integer version "Default: 0 — [TH-4] Optimistic Locking counter. INCREMENT on every UPDATE."
        boolean is_deleted
    }

    CHI_TIET_PHU_KIEN_PHIEU_THUE {
        uuid phieu_thue_id PK, FK
        uuid phu_kien_id PK, FK
        integer so_luong "Tổng SL xuất cho khách. IMMUTABLE sau khi tạo."
        decimal gia_thue_snapshot "Snapshot giá thuê/đơn vị tại thời điểm tạo phiếu"
        decimal gia_coc_snapshot "Snapshot giá cọc/đơn vị tại thời điểm tạo phiếu"
        decimal gia_tri_tai_san_snapshot "Snapshot gia_tri_tai_san tại thời điểm thuê [M-09]"
        %% --- Partial Return Breakdown (BS-2 Fix) ---
        %% DB CHECK: sl_tra_bt + sl_tra_hu_hong + sl_mat = so_luong (khi phiếu COMPLETED)
        integer sl_tra_bt "Nullable — SL trả bình thường, hoàn cọc 100%%"
        integer sl_tra_hu_hong "Nullable — SL trả hư/rách, tính phí đền bù"
        integer sl_mat "Nullable — SL mất hoàn toàn, tính đền theo gia_tri_tai_san"
        decimal phi_den_bu_hu_hong "Nullable — sl_tra_hu_hong * gia_coc_snapshot * he_so_hu_hong"
        decimal phi_den_bu_mat "Nullable — sl_mat * gia_tri_tai_san (snapshot từ PHU_KIEN)"
    }

    %% [TH-1] PAYMENT TRACKING — End-of-Day Reconciliation Entity
    LICH_SU_THANH_TOAN {
        uuid id PK
        uuid phieu_thue_id FK
        uuid nhan_vien_id FK "Nhân viên thực hiện giao dịch"
        varchar loai_giao_dich "THU|CHI — Thu = nhận tiền từ KH, Chi = trả lại cho KH"
        varchar phuong_thuc "TIEN_MAT|CHUYEN_KHOAN"
        decimal so_tien "Precision: 10,2 — luôn dương; loai_giao_dich xác định chiều"
        varchar ghi_chu "Nullable — mã tham chiếu CK, note thủ công"
        timestamp thoi_gian "Default: CURRENT_TIMESTAMP"
    }

    CAU_HINH_HE_THONG {
        uuid id PK
        varchar ten_tham_so "UNIQUE — VD: HE_SO_PHAT_TRE, TY_LE_COC"
        decimal gia_tri
        varchar mo_ta
        uuid cap_nhat_boi FK "NHAN_VIEN.id — chỉ QUANLY"
        timestamp cap_nhat_luc "Default: CURRENT_TIMESTAMP"
    }
```

---

## 2. Từ điển Dữ liệu Cốt lõi (Data Dictionary - Tech Lead's Notes)

- **`LICH_SU_THANH_TOAN` [TH-1 Fix]:** Mỗi hành động thu/chi tiền thực tế đều tạo một bản ghi. Một phiếu thuê có thể có nhiều giao dịch: thu cọc (THU/TIEN_MAT), thu thêm khi thiếu tiền (THU/CHUYEN_KHOAN), trả thừa (CHI/TIEN_MAT). **Bảng này là nền tảng để chốt ca (End-of-Day Reconciliation):** `SELECT SUM(so_tien) WHERE loai = 'THU' AND phuong_thuc = 'TIEN_MAT'` → số tiền mặt trong két. Bản ghi là **Immutable** sau khi INSERT.
- **`PHIEU_THUE.trang_thai` mở rộng [TH-3 Fix]:** Thêm `FORCE_CLOSED` (Quản lý đóng ép khi khách bỏ đi, ghi nợ vào `du_no`) và `UNSETTLED_DEBT` (khách đã ký xác nhận nợ, đồ đã trả về kho). Cả hai trạng thái này đều trigger chuyển `ItemState` về `AWAITING_INSPECTION` và Block `KHACH_HANG.is_blacklisted = true` ngay lập tức.
- **`PHU_KIEN.version`:** Cột change-detection để invalidate client-side cache. Trong checkout flow, concurrency control được xử lý bởi Pessimistic Lock `SELECT ... FOR UPDATE` trong Transaction (SA-05). KHÔNG dùng Optimistic Lock pattern (WHERE version = ?) cho nghiệp vụ checkout vì risk of excessive retry under load.
- **`CHI_TIET_PHU_KIEN_PHIEU_THUE` (Composite PK — Partial Return Schema):** Khóa chính là `(phieu_thue_id, phu_kien_id)`. **[BS-2]** Schema cũ dùng 1 enum `tinh_trang_tra` không thể mô tả tình huống "thuê 5 mấn, trả 3 bình thường, 1 rách, 1 mất". Schema mới phân rã theo số lượng từng điều kiện (`sl_tra_bt`, `sl_tra_hu_hong`, `sl_mat`) + tách riêng khoản đền bù. **DB-level constraint bắt buộc:** `sl_tra_bt + sl_tra_hu_hong + sl_mat = so_luong` (áp dụng khi phiếu chuyển sang `COMPLETED`). `SettlementCalculationEngine` tổng hợp `phi_den_bu_hu_hong + phi_den_bu_mat` để ra tổng bồi thường phụ kiện.
- **`CAU_HINH_HE_THONG`:** Bảng cấu hình tài chính bất biến (append-only). Mỗi lần Quản lý điều chỉnh hệ số phạt, một bản ghi mới được tạo. `SettlementCalculationEngine` luôn lấy bản ghi mới nhất (đựa theo `cap_nhat_luc DESC LIMIT 1`).
- **`LICH_SU_BAO_TRI.chi_phi_uoc_tinh`:** Cho phép Thủ kho theo dõi chi phí sửa chữa, hỗ trợ ló báo cáo ROI vật phẩm.
- **`CHI_TIET_PHIEU_THUE` (Composite Primary Key):** Khóa chính là sự kết hợp của `(phieu_thue_id, barcode_id)`. Điều này đảm bảo một vật phẩm vật lý không thể bị quét trùng 2 lần vào cùng một phiếu thuê. Cột `gia_thue_snapshot` và `gia_coc_snapshot` là bắt buộc để ngăn chặn hiệu ứng "Ripple Effect".
- **`KHACH_HANG.cccd_text`:** Dữ liệu nhạy cảm. Yêu cầu mã hóa (Encryption at rest) ở tầng Database (pgcrypto) hoặc tầng Application (AES-256) trước khi lưu.
- **`TRANG_PHUC_VAT_LY.barcode_id`:** Sử dụng VARCHAR thay vì UUID vì mã này cần được in ra tem nhãn với độ dài ngắn, dễ đọc bằng mắt thường (Ví dụ: `NBL-M-001`). Được đánh `INDEX` để tăng tốc độ truy vấn từ súng bắn mã vạch.
- **`PHIEU_THUE.tong_tien_...`:** Đây là các cột _Materialized_ (Được tính toán sẵn và lưu lại). Dù vi phạm nhẹ quy tắc chuẩn hóa, trong thực tế (Pragmatic Engineering), ta lưu luôn ở bảng cha để tối ưu hóa truy vấn Dashboard Doanh thu.

---

## 3. Báo cáo Chuẩn hóa Dữ liệu (Database Normalization Report)

Dưới góc độ học thuật, Schema này đã vượt qua các bài kiểm tra chuẩn hóa khắt khe để đạt **Dạng chuẩn 3 (3NF - Third Normal Form)**:

### 3.1. Dạng chuẩn 1 (1NF - Atomic Values)

- **Tiêu chí:** Mọi thuộc tính phải là nguyên tố (Atomic), không chứa mảng hoặc nhóm dữ liệu lặp lại.
- **Báo cáo:** Bản nháp cũ có lưu trữ `Danh_sach_phu_kien` dạng chuỗi phân cách bằng dấu phẩy trong bảng Đơn Thuê. Ở bản này, lỗi đó đã bị triệt tiêu. Các phụ kiện (mấn, quạt) được quản lý **theo số lượng** qua bảng `PHU_KIEN` + `CHI_TIET_PHU_KIEN_PHIEU_THUE`, thay vì bị sai lầm tách thành các bản ghi `TRANG_PHUC_VAT_LY` với barcode riêng. Đạt 1NF.

### 3.2. Dạng chuẩn 2 (2NF - No Partial Dependency)

- **Tiêu chí:** Đạt 1NF và mọi thuộc tính không khóa phải phụ thuộc vào _toàn bộ_ khóa chính (áp dụng cho bảng có Composite Key).
- **Báo cáo:** Bảng `CHI_TIET_PHIEU_THUE` có khóa chính phức hợp `(phieu_thue_id, barcode_id)`. Các thuộc tính `gia_thue_snapshot`, `tinh_trang_tra` phụ thuộc hoàn toàn vào cả hai khóa này. Ta không thể biết tình trạng trả đồ nếu chỉ biết mã phiếu hoặc chỉ biết mã đồ. Do đó, đạt 2NF tuyệt đối.

### 3.3. Dạng chuẩn 3 (3NF - No Transitive Dependency)

- **Tiêu chí:** Đạt 2NF và không có thuộc tính không khóa nào phụ thuộc bắc cầu vào một thuộc tính không khóa khác.
- **Báo cáo:** Tách biệt thành công thực thể `MAU_TRANG_PHUC` và `TRANG_PHUC_VAT_LY`. Nếu gộp chung, `ten_mau` và `gia_thue` sẽ bị lặp lại ở mỗi sản phẩm vật lý (phụ thuộc bắc cầu qua `mau_trang_phuc_id`). Việc tách bảng giúp cập nhật tên/giá của "Nhật Bình Lam" chỉ ở 1 nơi duy nhất (`MAU_TRANG_PHUC`), tránh dị thường cập nhật (Update Anomaly). Đạt 3NF.

---

**Hệ thống chuyên gia dừng lại tại đây.** Cấu trúc Database đã sẵn sàng để gen ra các Script DDL (Data Definition Language).

Vui lòng gõ **`[Bước 5]`** kèm theo **tên luồng chức năng** (VD: _"Sequence cho chức năng Lập phiếu thuê"_ hoặc _"Sequence cho chức năng Nhận trả đồ"_) để tôi tiến hành vẽ Sequence Diagram chi tiết qua các layer của hệ thống (UI -> Controller -> Service -> Repository -> Database).
