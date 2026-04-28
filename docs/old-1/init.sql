-- ==============================================================
-- INIT.SQL — Hệ thống Quản lý Cửa hàng Cho thuê Cổ phục Huế
-- Database: PostgreSQL 14+
-- Version: 2.1 (Post-Audit — Full Schema)
-- Encoding: UTF-8
-- ==============================================================
-- Thứ tự tạo bảng (tuân thủ Foreign Key dependency):
--   1. NHAN_VIEN          (không có FK ngoài)
--   2. LICH_SU_MAT_KHAU   (→ NHAN_VIEN)
--   3. KHACH_HANG         (→ NHAN_VIEN)
--   4. MAU_TRANG_PHUC     (không có FK ngoài)
--   5. TRANG_PHUC_VAT_LY  (→ MAU_TRANG_PHUC)
--   6. PHU_KIEN           (không có FK ngoài)
--   7. PHIEU_THUE         (→ KHACH_HANG, NHAN_VIEN)
--   8. CHI_TIET_PHIEU_THUE          (→ PHIEU_THUE, TRANG_PHUC_VAT_LY)
--   9. CHI_TIET_PHU_KIEN_PHIEU_THUE (→ PHIEU_THUE, PHU_KIEN)
--  10. LICH_SU_BAO_TRI    (→ TRANG_PHUC_VAT_LY, NHAN_VIEN)
--  11. LICH_SU_THANH_TOAN (→ PHIEU_THUE, NHAN_VIEN)
--  12. CAU_HINH_HE_THONG  (→ NHAN_VIEN)
--  13. AUDIT_LOG          (generic audit trail)
-- ==============================================================

-- === TIỀN XỬ LÝ ===
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SET check_function_bodies = false;
SET client_min_messages = warning;

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";     -- gen_random_uuid(), pgp_sym_encrypt/decrypt
CREATE EXTENSION IF NOT EXISTS "pg_trgm";      -- Fuzzy search cho ho_ten (LIKE '%...%')

-- ==============================================================
-- ENUMS — Định nghĩa kiểu dữ liệu liệt kê
-- ==============================================================

CREATE TYPE nhan_vien_role AS ENUM ('LETAN', 'THUKHO', 'QUANLY');

CREATE TYPE item_state AS ENUM (
    'IN_STORE',           -- Sẵn sàng cho thuê [SAN_SANG]
    'RENTED',             -- Đang ở tay khách [DANG_THUE]
    'AWAITING_INSPECTION',-- Đã trả, chờ kiểm định [CHO_KIEM_DINH]
    'WASHING',            -- Đang giặt/ủi [DANG_GIAT]
    'UNDER_REPAIR',       -- Đang sửa chữa [DANG_SUA]
    'DAMAGED'             -- Hỏng/mất — Terminal state [HU_HONG]
);

CREATE TYPE order_status AS ENUM (
    'ACTIVE',             -- Đang thuê
    'COMPLETED',          -- Đã tất toán
    'CANCELLED',          -- Đã hủy (trước khi giao đồ)
    'FORCE_CLOSED',       -- Quản lý đóng ép — khách bỏ đồ
    'UNSETTLED_DEBT'      -- Khách ký xác nhận nợ, đồ đã về kho
);

CREATE TYPE return_state AS ENUM (
    'NORMAL',             -- Trả bình thường
    'DAMAGED',            -- Bị hư hỏng/rách
    'LOST'                -- Bị mất
    -- NOTE: 'LATE' đã bị loại bỏ — trễ hạn là thuộc tính PHIEU_THUE, không phải per-item
);

CREATE TYPE payment_direction AS ENUM (
    'THU',                -- Thu tiền từ khách
    'CHI'                 -- Chi tiền trả lại khách
);

CREATE TYPE payment_method AS ENUM (
    'TIEN_MAT',
    'CHUYEN_KHOAN'
);

CREATE TYPE maintenance_action AS ENUM (
    'GIAT_UI',            -- Giặt ủi
    'SUA_CHUA',           -- Sửa chữa (may, vá, v.v.)
    'BO_MAU'              -- Bổ sung phụ liệu, thêm hoa văn
);

-- ==============================================================
-- BẢNG 1: NHAN_VIEN
-- ==============================================================

CREATE TABLE nhan_vien (
    id                  UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    username            VARCHAR(50)     NOT NULL,
    password_hash       VARCHAR(255)    NOT NULL,           -- BCrypt hash (cost=12)
    ho_ten              VARCHAR(100)    NOT NULL,
    role                nhan_vien_role  NOT NULL,
    is_active           BOOLEAN         NOT NULL DEFAULT TRUE,   -- FALSE = nhân viên đã nghỉ việc
    is_deleted          BOOLEAN         NOT NULL DEFAULT FALSE,  -- Soft-delete flag
    failed_attempts     INTEGER         NOT NULL DEFAULT 0,      -- Đếm lần nhập sai mật khẩu liên tiếp
    lock_until          TIMESTAMPTZ     NULL,                    -- NULL = không bị khóa

    CONSTRAINT uq_nhan_vien_username UNIQUE (username),
    CONSTRAINT chk_failed_attempts_non_negative CHECK (failed_attempts >= 0)
);

CREATE INDEX idx_nhan_vien_username ON nhan_vien (username) WHERE is_deleted = FALSE;

COMMENT ON TABLE nhan_vien IS 'Tài khoản nhân viên hệ thống. Soft-delete qua is_deleted.';
COMMENT ON COLUMN nhan_vien.password_hash IS 'BCrypt hash với cost factor >= 12. KHÔNG lưu plaintext.';
COMMENT ON COLUMN nhan_vien.failed_attempts IS 'Reset về 0 khi đăng nhập thành công. Khóa khi đạt 5.';
COMMENT ON COLUMN nhan_vien.lock_until IS 'Tài khoản bị khóa đến thời điểm này. Null = không bị khóa.';

-- ==============================================================
-- BẢNG 2: LICH_SU_MAT_KHAU
-- Mục đích: Kiểm tra "Không được trùng 3 mật khẩu gần nhất" [FR-01-03]
-- ==============================================================

CREATE TABLE lich_su_mat_khau (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    nhan_vien_id    UUID        NOT NULL REFERENCES nhan_vien(id) ON DELETE CASCADE,
    password_hash   VARCHAR(255) NOT NULL,      -- BCrypt hash của mật khẩu cũ
    doi_luc         TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_lsmk_nhan_vien_id ON lich_su_mat_khau (nhan_vien_id, doi_luc DESC);

COMMENT ON TABLE lich_su_mat_khau IS 'Lịch sử mật khẩu. Immutable — chỉ INSERT, không UPDATE/DELETE.';

-- ==============================================================
-- BẢNG 3: KHACH_HANG
-- ==============================================================

CREATE TABLE khach_hang (
    id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    so_dien_thoai   VARCHAR(15) NOT NULL,
    ho_ten          VARCHAR(100) NOT NULL,
    cccd_text       TEXT        NULL,               -- Mã hóa AES-256 ở tầng Application trước khi lưu
    diem_uy_tin     INTEGER     NOT NULL DEFAULT 100,
    is_blacklisted  BOOLEAN     NOT NULL DEFAULT FALSE,
    blacklist_reason TEXT       NULL,               -- Lý do blacklist (bắt buộc khi is_blacklisted=true)
    blacklisted_at  TIMESTAMPTZ NULL,               -- Thời điểm blacklist
    blacklisted_by  UUID        NULL REFERENCES nhan_vien(id) ON DELETE SET NULL,

    CONSTRAINT uq_khach_hang_sdt UNIQUE (so_dien_thoai),
    CONSTRAINT chk_blacklist_requires_reason CHECK (
        (is_blacklisted = FALSE)
        OR (is_blacklisted = TRUE AND blacklist_reason IS NOT NULL AND blacklisted_at IS NOT NULL)
    ),
    CONSTRAINT chk_diem_uy_tin_range CHECK (diem_uy_tin BETWEEN 0 AND 100)
);

CREATE INDEX idx_khach_hang_sdt ON khach_hang (so_dien_thoai);
CREATE INDEX idx_khach_hang_is_blacklisted ON khach_hang (is_blacklisted) WHERE is_blacklisted = TRUE;
-- Fuzzy search index cho tìm kiếm tên khách
CREATE INDEX idx_khach_hang_ho_ten_trgm ON khach_hang USING gin (ho_ten gin_trgm_ops);

COMMENT ON COLUMN khach_hang.cccd_text IS 'Số VNeID/CCCD dạng text, mã hóa AES-256 ở tầng App. KHÔNG lưu hình ảnh CCCD [GA-01].';

-- ==============================================================
-- BẢNG 4: MAU_TRANG_PHUC
-- ==============================================================

CREATE TABLE mau_trang_phuc (
    id              UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    ten_mau         VARCHAR(200)    NOT NULL,
    phan_loai       VARCHAR(50)     NOT NULL,           -- NHAT_BINH, AO_TAC, AO_GIAO_LINH, AO_NGU_THAN, HANBOK
    gia_thue        NUMERIC(15,2)   NOT NULL,           -- Giá thuê cơ bản (VND/lần)
    gia_tri_tai_san NUMERIC(15,2)   NOT NULL,           -- Giá trị tài sản — cơ sở tính cọc [GA-02]
    is_deleted      BOOLEAN         NOT NULL DEFAULT FALSE,

    CONSTRAINT chk_gia_thue_positive CHECK (gia_thue > 0),
    CONSTRAINT chk_gia_tri_tai_san_positive CHECK (gia_tri_tai_san > 0)
);

COMMENT ON COLUMN mau_trang_phuc.gia_tri_tai_san IS 'Giá trị tài sản thực tế. Dùng làm cơ sở tính tiền cọc = 100% giá trị này [GA-02].';
COMMENT ON COLUMN mau_trang_phuc.is_deleted IS 'Soft-delete. KHÔNG xóa vật lý để bảo toàn FK từ chi_tiet_phieu_thue [BR-10].';

-- ==============================================================
-- BẢNG 5: TRANG_PHUC_VAT_LY
-- ==============================================================

CREATE TABLE trang_phuc_vat_ly (
    barcode_id          VARCHAR(30)     PRIMARY KEY,       -- VD: NBL-M-001. Ngắn để in nhãn
    mau_trang_phuc_id   UUID            NOT NULL REFERENCES mau_trang_phuc(id),
    kich_co             VARCHAR(10)     NOT NULL,           -- S, M, L, XL, ONE-SIZE
    trang_thai          item_state      NOT NULL DEFAULT 'IN_STORE',
    ghi_chu_loi         TEXT            NULL,               -- Ghi chú lỗi hiện tại (xóa khi về IN_STORE)

    CONSTRAINT chk_kich_co_valid CHECK (kich_co IN ('S', 'M', 'L', 'XL', 'XXL', 'ONE-SIZE'))
);

CREATE INDEX idx_tpvl_mau_id ON trang_phuc_vat_ly (mau_trang_phuc_id);
CREATE INDEX idx_tpvl_trang_thai ON trang_phuc_vat_ly (trang_thai);
-- Index đặc biệt cho POS query — chỉ IN_STORE mới xuất hiện trên màn hình Lễ tân
CREATE INDEX idx_tpvl_in_store ON trang_phuc_vat_ly (mau_trang_phuc_id) WHERE trang_thai = 'IN_STORE';

COMMENT ON TABLE trang_phuc_vat_ly IS 'Từng mảnh cổ phục vật lý. Quản lý theo FSM 6 trạng thái [GA-06].';
COMMENT ON COLUMN trang_phuc_vat_ly.barcode_id IS 'VARCHAR thay vì UUID — cần đọc bằng mắt thường khi in nhãn barcode.';

-- ==============================================================
-- BẢNG 6: PHU_KIEN
-- ==============================================================

CREATE TABLE phu_kien (
    id              UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    ten_phu_kien    VARCHAR(100)    NOT NULL,
    phan_loai       VARCHAR(50)     NOT NULL,           -- MAN, THAT_LUNG, QUAT, TRAM, KHAC
    gia_thue        NUMERIC(15,2)   NOT NULL,
    gia_tri_tai_san NUMERIC(15,2)   NOT NULL,
    so_luong_ton    INTEGER         NOT NULL DEFAULT 0,
    version         INTEGER         NOT NULL DEFAULT 0, -- Change-detection cho cache invalidation
    is_deleted      BOOLEAN         NOT NULL DEFAULT FALSE,

    CONSTRAINT chk_phu_kien_gia_thue_positive CHECK (gia_thue >= 0),
    CONSTRAINT chk_phu_kien_gia_tri_positive CHECK (gia_tri_tai_san >= 0),
    CONSTRAINT chk_non_negative_stock CHECK (so_luong_ton >= 0)   -- [M-20] Safety net
);

COMMENT ON COLUMN phu_kien.so_luong_ton IS 'Quản lý theo số lượng tổng [GA-08]. KHÔNG barcode từng cái.';
COMMENT ON COLUMN phu_kien.version IS 'Change-detection cho cache invalidation. Checkout dùng Pessimistic Lock, không Optimistic Lock.';

-- ==============================================================
-- BẢNG 7: PHIEU_THUE
-- ==============================================================

CREATE TABLE phieu_thue (
    id                  UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    khach_hang_id       UUID            NOT NULL REFERENCES khach_hang(id),
    nhan_vien_id        UUID            NOT NULL REFERENCES nhan_vien(id),
    ngay_tao            TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ngay_tra_du_kien    TIMESTAMPTZ     NOT NULL,
    ngay_tra_thuc_te    TIMESTAMPTZ     NULL,               -- Null khi chưa trả
    tong_tien_coc       NUMERIC(15,2)   NOT NULL,
    tong_tien_thue      NUMERIC(15,2)   NOT NULL,
    tong_phi_phat       NUMERIC(15,2)   NOT NULL DEFAULT 0,
    du_no               NUMERIC(15,2)   NULL,               -- Số tiền khách còn thiếu khi FORCE_CLOSED
    trang_thai          order_status    NOT NULL DEFAULT 'ACTIVE',
    ly_do_huy           TEXT            NULL,               -- Lý do khi CANCELLED hoặc FORCE_CLOSED

    CONSTRAINT chk_phieu_thue_tien_non_negative CHECK (
        tong_tien_coc >= 0 AND tong_tien_thue >= 0 AND tong_phi_phat >= 0
    ),
    CONSTRAINT chk_ngay_tra_du_kien CHECK (ngay_tra_du_kien > ngay_tao),
    CONSTRAINT chk_ly_do_khi_huy CHECK (
        trang_thai NOT IN ('CANCELLED', 'FORCE_CLOSED') OR ly_do_huy IS NOT NULL
    )
);

CREATE INDEX idx_phieu_thue_khach_hang ON phieu_thue (khach_hang_id);
CREATE INDEX idx_phieu_thue_nhan_vien ON phieu_thue (nhan_vien_id);
CREATE INDEX idx_phieu_thue_trang_thai ON phieu_thue (trang_thai);
CREATE INDEX idx_phieu_thue_active ON phieu_thue (ngay_tra_du_kien) WHERE trang_thai = 'ACTIVE';
-- Index cho UC-20: Cảnh báo phiếu quá hạn
CREATE INDEX idx_phieu_thue_overdue ON phieu_thue (ngay_tra_du_kien) 
    WHERE trang_thai = 'ACTIVE';

COMMENT ON COLUMN phieu_thue.tong_tien_coc IS 'Materialized sum. Vi phạm nhẹ 3NF nhưng cần cho Dashboard performance.';
COMMENT ON COLUMN phieu_thue.du_no IS 'Chỉ có giá trị khi FORCE_CLOSED. Số tiền khách còn nợ cửa hàng.';

-- ==============================================================
-- BẢNG 8: CHI_TIET_PHIEU_THUE
-- ==============================================================

CREATE TABLE chi_tiet_phieu_thue (
    phieu_thue_id           UUID            NOT NULL REFERENCES phieu_thue(id),
    barcode_id              VARCHAR(30)     NOT NULL REFERENCES trang_phuc_vat_ly(barcode_id),
    gia_thue_snapshot       NUMERIC(15,2)   NOT NULL,   -- [GA-07] Khóa cứng giá tại thời điểm thuê
    gia_coc_snapshot        NUMERIC(15,2)   NOT NULL,   -- Snapshot gia_tri_tai_san tại thời điểm thuê
    tinh_trang_truoc_thue   TEXT            NULL,        -- [FR-04-03] Ghi chú vật lý trước khi giao. Null = hoàn hảo
    tinh_trang_tra          return_state    NULL,        -- Null khi chưa check-in
    phi_den_bu              NUMERIC(15,2)   NULL DEFAULT 0,  -- Phí đền bù nếu DAMAGED/LOST

    PRIMARY KEY (phieu_thue_id, barcode_id),             -- Composite PK: ngăn quét trùng barcode

    CONSTRAINT chk_phi_den_bu_non_negative CHECK (phi_den_bu IS NULL OR phi_den_bu >= 0),
    CONSTRAINT chk_gia_snapshot_positive CHECK (gia_thue_snapshot > 0 AND gia_coc_snapshot > 0)
);

CREATE INDEX idx_ctpt_phieu_thue ON chi_tiet_phieu_thue (phieu_thue_id);
CREATE INDEX idx_ctpt_barcode ON chi_tiet_phieu_thue (barcode_id);

COMMENT ON COLUMN chi_tiet_phieu_thue.gia_thue_snapshot IS '[GA-07] Bất biến sau checkout. Thay đổi giá gốc không ảnh hưởng hóa đơn cũ.';
COMMENT ON COLUMN chi_tiet_phieu_thue.tinh_trang_truoc_thue IS '[FR-04-03] Null = bình thường. Cơ sở pháp lý khi tranh chấp đền bù.';

-- ==============================================================
-- BẢNG 9: CHI_TIET_PHU_KIEN_PHIEU_THUE
-- ==============================================================

CREATE TABLE chi_tiet_phu_kien_phieu_thue (
    phieu_thue_id       UUID            NOT NULL REFERENCES phieu_thue(id),
    phu_kien_id         UUID            NOT NULL REFERENCES phu_kien(id),
    so_luong            INTEGER         NOT NULL,           -- Tổng SL xuất. IMMUTABLE sau khi tạo
    gia_thue_snapshot   NUMERIC(15,2)   NOT NULL,
    gia_coc_snapshot    NUMERIC(15,2)   NOT NULL,
    gia_tri_tai_san_snapshot NUMERIC(15,2) NOT NULL,        -- [M-09] Snapshot để tính phi_den_bu_mat
    -- Partial Return Breakdown [BS-2 Fix]
    sl_tra_bt           INTEGER         NULL,               -- SL trả bình thường
    sl_tra_hu_hong      INTEGER         NULL,               -- SL trả hư/rách
    sl_mat              INTEGER         NULL,               -- SL mất hoàn toàn
    phi_den_bu_hu_hong  NUMERIC(15,2)   NULL,
    phi_den_bu_mat      NUMERIC(15,2)   NULL,

    PRIMARY KEY (phieu_thue_id, phu_kien_id),

    CONSTRAINT chk_so_luong_positive CHECK (so_luong > 0),
    CONSTRAINT chk_return_qty_non_negative CHECK (
        (sl_tra_bt IS NULL OR sl_tra_bt >= 0) AND
        (sl_tra_hu_hong IS NULL OR sl_tra_hu_hong >= 0) AND
        (sl_mat IS NULL OR sl_mat >= 0)
    ),
    -- [M-18] Tổng số lượng trả phải bằng số lượng thuê (chỉ kiểm tra khi đã check-in)
    CONSTRAINT chk_return_qty_sum CHECK (
        (sl_tra_bt IS NULL AND sl_tra_hu_hong IS NULL AND sl_mat IS NULL)   -- Chưa check-in
        OR (sl_tra_bt + sl_tra_hu_hong + sl_mat = so_luong)                 -- Đã check-in đủ
    )
);

COMMENT ON COLUMN chi_tiet_phu_kien_phieu_thue.so_luong IS 'IMMUTABLE sau khi INSERT. Đây là số lượng đã xuất kho.';
COMMENT ON COLUMN chi_tiet_phu_kien_phieu_thue.gia_tri_tai_san_snapshot IS '[M-09] Snapshot để tính phi_den_bu_mat = sl_mat * gia_tri_tai_san_snapshot.';

-- ==============================================================
-- BẢNG 10: LICH_SU_BAO_TRI
-- ==============================================================

CREATE TABLE lich_su_bao_tri (
    id                      UUID                PRIMARY KEY DEFAULT gen_random_uuid(),
    barcode_id              VARCHAR(30)         NOT NULL REFERENCES trang_phuc_vat_ly(barcode_id),
    nhan_vien_id            UUID                NOT NULL REFERENCES nhan_vien(id),
    ngay_bat_dau            TIMESTAMPTZ         NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ngay_du_kien_hoan_tat   TIMESTAMPTZ         NULL,
    ngay_hoan_tat           TIMESTAMPTZ         NULL,       -- Null khi chưa hoàn tất
    mo_ta_loi               TEXT                NOT NULL,
    hanh_dong               maintenance_action  NOT NULL,
    chi_phi_uoc_tinh        NUMERIC(15,2)       NULL,

    -- [M-19] Ngày dự kiến hoàn tất phải sau ngày bắt đầu
    CONSTRAINT chk_maintenance_date CHECK (
        ngay_du_kien_hoan_tat IS NULL OR ngay_du_kien_hoan_tat > ngay_bat_dau
    ),
    CONSTRAINT chk_ngay_hoan_tat_after_start CHECK (
        ngay_hoan_tat IS NULL OR ngay_hoan_tat >= ngay_bat_dau
    ),
    CONSTRAINT chk_chi_phi_non_negative CHECK (chi_phi_uoc_tinh IS NULL OR chi_phi_uoc_tinh >= 0)
);

CREATE INDEX idx_lsbt_barcode ON lich_su_bao_tri (barcode_id);
CREATE INDEX idx_lsbt_open ON lich_su_bao_tri (barcode_id) WHERE ngay_hoan_tat IS NULL;

COMMENT ON TABLE lich_su_bao_tri IS 'IMMUTABLE sau khi INSERT. Chỉ được thêm ngay_hoan_tat khi hoàn tất bảo trì [FR-02-07].';

-- ==============================================================
-- BẢNG 11: LICH_SU_THANH_TOAN
-- Sổ cái bất biến cho mọi giao dịch tiền. Nền tảng UC-21 Chốt Ca.
-- ==============================================================

CREATE TABLE lich_su_thanh_toan (
    id                  UUID                PRIMARY KEY DEFAULT gen_random_uuid(),
    phieu_thue_id       UUID                NOT NULL REFERENCES phieu_thue(id),
    nhan_vien_id        UUID                NOT NULL REFERENCES nhan_vien(id),
    loai_giao_dich      payment_direction   NOT NULL,   -- THU hoặc CHI
    phuong_thuc         payment_method      NOT NULL,   -- TIEN_MAT hoặc CHUYEN_KHOAN
    so_tien             NUMERIC(15,2)       NOT NULL,   -- Luôn dương; loai_giao_dich xác định chiều
    ghi_chu             TEXT                NULL,        -- Mã tham chiếu CK, ghi chú thủ công
    thoi_gian           TIMESTAMPTZ         NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_so_tien_positive CHECK (so_tien > 0)
);

CREATE INDEX idx_lst_phieu_thue ON lich_su_thanh_toan (phieu_thue_id);
CREATE INDEX idx_lst_nhan_vien ON lich_su_thanh_toan (nhan_vien_id);
-- Index quan trọng cho UC-21: Chốt Ca theo ngày
CREATE INDEX idx_lst_thoi_gian_date ON lich_su_thanh_toan (DATE(thoi_gian AT TIME ZONE 'Asia/Ho_Chi_Minh'));
-- Index cho reconciliation query chính
CREATE INDEX idx_lst_reconciliation ON lich_su_thanh_toan (loai_giao_dich, phuong_thuc, thoi_gian);

COMMENT ON TABLE lich_su_thanh_toan IS 'Immutable payment ledger. KHÔNG UPDATE/DELETE sau khi INSERT. Nền tảng Chốt Ca [UC-21].';
COMMENT ON COLUMN lich_su_thanh_toan.so_tien IS 'Luôn dương. loai_giao_dich (THU/CHI) xác định chiều dòng tiền.';

-- ==============================================================
-- BẢNG 12: CAU_HINH_HE_THONG
-- Append-only config store. Mỗi thay đổi tạo bản ghi mới.
-- ==============================================================

CREATE TABLE cau_hinh_he_thong (
    id              UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    ten_tham_so     VARCHAR(100)    NOT NULL,               -- VD: HE_SO_PHAT_TRE, GIO_CHAP_NHAN
    gia_tri         NUMERIC(15,4)   NOT NULL,
    mo_ta           TEXT            NULL,
    cap_nhat_boi    UUID            NOT NULL REFERENCES nhan_vien(id),
    cap_nhat_luc    TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP

    -- KHÔNG có UNIQUE constraint trên ten_tham_so — có nhiều bản ghi cùng key để lưu lịch sử
    -- Application luôn lấy: SELECT ... WHERE ten_tham_so = ? ORDER BY cap_nhat_luc DESC LIMIT 1
);

CREATE INDEX idx_chs_ten_tham_so ON cau_hinh_he_thong (ten_tham_so, cap_nhat_luc DESC);

COMMENT ON TABLE cau_hinh_he_thong IS 'Append-only. Không UPDATE/DELETE. Lấy bản mới nhất theo cap_nhat_luc DESC LIMIT 1.';

-- ==============================================================
-- BẢNG 13: AUDIT_LOG
-- Generic audit trail cho mọi thao tác thay đổi quan trọng [SRS 6.2]
-- ==============================================================

CREATE TABLE audit_log (
    id              UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
    nhan_vien_id    UUID            NULL REFERENCES nhan_vien(id) ON DELETE SET NULL,
    table_name      VARCHAR(100)    NOT NULL,   -- Tên bảng bị thay đổi
    record_id       TEXT            NOT NULL,   -- PK của bản ghi bị thay đổi (TEXT để universal)
    action          VARCHAR(20)     NOT NULL,   -- INSERT, UPDATE, DELETE, STATE_CHANGE
    old_data        JSONB           NULL,        -- Dữ liệu trước khi thay đổi
    new_data        JSONB           NULL,        -- Dữ liệu sau khi thay đổi
    ip_address      INET            NULL,        -- IP của client (từ JWT claim hoặc request header)
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_log_nhan_vien ON audit_log (nhan_vien_id);
CREATE INDEX idx_audit_log_table ON audit_log (table_name, record_id);
CREATE INDEX idx_audit_log_created_at ON audit_log (created_at DESC);

COMMENT ON TABLE audit_log IS '[SRS 6.2] Ghi đầy đủ: ai, làm gì, lúc nào, dữ liệu cũ → mới. IMMUTABLE.';

-- ==============================================================
-- TRIGGERS — Tự động audit khi thay đổi trạng thái item quan trọng
-- ==============================================================

-- Trigger: Ghi audit log khi trạng thái TRANG_PHUC_VAT_LY thay đổi [BR-09]
CREATE OR REPLACE FUNCTION fn_audit_item_state_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.trang_thai IS DISTINCT FROM NEW.trang_thai THEN
        INSERT INTO audit_log (
            nhan_vien_id, table_name, record_id, action, old_data, new_data
        ) VALUES (
            current_setting('app.current_user_id', TRUE)::UUID,
            'trang_phuc_vat_ly',
            NEW.barcode_id,
            'STATE_CHANGE',
            jsonb_build_object('trang_thai', OLD.trang_thai, 'ghi_chu_loi', OLD.ghi_chu_loi),
            jsonb_build_object('trang_thai', NEW.trang_thai, 'ghi_chu_loi', NEW.ghi_chu_loi)
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_tpvl_audit_state
    AFTER UPDATE ON trang_phuc_vat_ly
    FOR EACH ROW EXECUTE FUNCTION fn_audit_item_state_change();

-- Trigger: Ghi audit log khi KHACH_HANG bị blacklist
CREATE OR REPLACE FUNCTION fn_audit_blacklist_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.is_blacklisted IS DISTINCT FROM NEW.is_blacklisted THEN
        INSERT INTO audit_log (
            nhan_vien_id, table_name, record_id, action, old_data, new_data
        ) VALUES (
            NEW.blacklisted_by,
            'khach_hang',
            NEW.id::TEXT,
            CASE WHEN NEW.is_blacklisted THEN 'BLACKLIST_ADD' ELSE 'BLACKLIST_REMOVE' END,
            jsonb_build_object('is_blacklisted', OLD.is_blacklisted),
            jsonb_build_object(
                'is_blacklisted', NEW.is_blacklisted,
                'blacklist_reason', NEW.blacklist_reason
            )
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_khach_hang_blacklist_audit
    AFTER UPDATE ON khach_hang
    FOR EACH ROW EXECUTE FUNCTION fn_audit_blacklist_change();

-- ==============================================================
-- DỮ LIỆU MẶC ĐỊNH (SEED DATA)
-- ==============================================================

-- 1. Tài khoản Quản lý mặc định
--    Username: admin | Mật khẩu tạm: Admin@2024! (PHẢI đổi ngay lần đầu đăng nhập)
--    Hash được tạo bằng: BCrypt.hashpw("Admin@2024!", BCrypt.gensalt(12))
INSERT INTO nhan_vien (id, username, password_hash, ho_ten, role, is_active)
VALUES (
    gen_random_uuid(),
    'admin',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4oGVTuBGze',  -- Admin@2024!
    'Quản lý Hệ thống',
    'QUANLY',
    TRUE
);

-- 2. Cấu hình tài chính mặc định
--    LẤY nhan_vien_id của admin vừa tạo
DO $$
DECLARE
    v_admin_id UUID;
BEGIN
    SELECT id INTO v_admin_id FROM nhan_vien WHERE username = 'admin';

    -- Hệ số phạt trễ hạn: 10% tiền thuê / giờ [GA-03]
    INSERT INTO cau_hinh_he_thong (ten_tham_so, gia_tri, mo_ta, cap_nhat_boi)
    VALUES ('HE_SO_PHAT_TRE_MOI_GIO', 0.1000, 'Tỷ lệ phí phạt = 10% tổng tiền thuê / giờ trễ hạn [GA-03]', v_admin_id);

    -- Thời gian châm chước: 1 giờ [GA-03]
    INSERT INTO cau_hinh_he_thong (ten_tham_so, gia_tri, mo_ta, cap_nhat_boi)
    VALUES ('GIO_CHAP_NHAN', 1.0000, 'Số giờ miễn phạt sau thời hạn trả [GA-03]', v_admin_id);

    -- Tỷ lệ cọc: 100% giá trị tài sản [GA-02]
    INSERT INTO cau_hinh_he_thong (ten_tham_so, gia_tri, mo_ta, cap_nhat_boi)
    VALUES ('TY_LE_COC_PHAN_TRAM', 1.0000, 'Tiền cọc = 100% gia_tri_tai_san [GA-02]', v_admin_id);

    -- Hệ số đền bù phụ kiện hư hỏng: 50% giá trị tài sản
    INSERT INTO cau_hinh_he_thong (ten_tham_so, gia_tri, mo_ta, cap_nhat_boi)
    VALUES ('HE_SO_DEN_BU_HU_HONG_PHU_KIEN', 0.5000, 'phi_den_bu_hu_hong = sl * gia_tri_tai_san * he_so_nay [GA-10]', v_admin_id);

    -- Giới hạn tối đa phí phạt: 100% tiền cọc [GA-03]
    INSERT INTO cau_hinh_he_thong (ten_tham_so, gia_tri, mo_ta, cap_nhat_boi)
    VALUES ('GIOIHAN_PHI_PHAT_TREN_COC', 1.0000, 'PhiPhat <= TienCoc * he_so_nay [GA-03]', v_admin_id);

END $$;

-- 3. Dữ liệu mẫu danh mục (Optional — xóa khi deploy production)
INSERT INTO mau_trang_phuc (ten_mau, phan_loai, gia_thue, gia_tri_tai_san)
VALUES
    ('Nhật Bình Lam (Size M)', 'NHAT_BINH', 200000, 1500000),
    ('Nhật Bình Đỏ (Size M)',  'NHAT_BINH', 200000, 1500000),
    ('Áo Tấc Xanh (Size L)',   'AO_TAC',    150000, 1200000),
    ('Áo Giao Lĩnh Vàng (Size M)', 'AO_GIAO_LINH', 180000, 1300000);

INSERT INTO phu_kien (ten_phu_kien, phan_loai, gia_thue, gia_tri_tai_san, so_luong_ton)
VALUES
    ('Mấn Phượng',   'MAN',       30000, 200000, 20),
    ('Quạt Lụa',     'QUAT',      20000, 150000, 15),
    ('Thắt Lưng Hổ', 'THAT_LUNG', 20000, 100000, 10),
    ('Trâm Ngọc',    'TRAM',      15000, 120000, 25);

-- ==============================================================
-- VIEWS HỮU ÍCH
-- ==============================================================

-- View: Sản phẩm sẵn sàng cho thuê (dùng cho POS Cart)
CREATE OR REPLACE VIEW v_san_pham_san_sang AS
SELECT
    t.barcode_id,
    t.kich_co,
    t.trang_thai,
    m.ten_mau,
    m.phan_loai,
    m.gia_thue,
    m.gia_tri_tai_san
FROM trang_phuc_vat_ly t
JOIN mau_trang_phuc m ON t.mau_trang_phuc_id = m.id
WHERE t.trang_thai = 'IN_STORE'
  AND m.is_deleted = FALSE;

COMMENT ON VIEW v_san_pham_san_sang IS 'Danh sách cổ phục đang sẵn sàng cho thuê. Dùng cho POS search.';

-- View: Phiếu thuê đang quá hạn (dùng cho UC-20)
CREATE OR REPLACE VIEW v_phieu_thue_qua_han AS
SELECT
    p.id AS order_id,
    p.ngay_tra_du_kien,
    EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - p.ngay_tra_du_kien)) / 3600 AS gio_qua_han,
    k.ho_ten AS khach_hang_ten,
    k.so_dien_thoai,
    p.tong_tien_coc,
    p.tong_tien_thue
FROM phieu_thue p
JOIN khach_hang k ON p.khach_hang_id = k.id
WHERE p.trang_thai = 'ACTIVE'
  AND p.ngay_tra_du_kien < CURRENT_TIMESTAMP
ORDER BY gio_qua_han DESC;

COMMENT ON VIEW v_phieu_thue_qua_han IS 'Phiếu thuê đang quá hạn trả. Tự động cập nhật theo realtime. [UC-20, FR-07-03]';

-- View: Đối soát dòng tiền theo ngày (dùng cho UC-21)
CREATE OR REPLACE VIEW v_doi_soat_ngay AS
SELECT
    DATE(thoi_gian AT TIME ZONE 'Asia/Ho_Chi_Minh')  AS ngay,
    loai_giao_dich,
    phuong_thuc,
    COUNT(*)                                           AS so_giao_dich,
    SUM(so_tien)                                       AS tong_so_tien
FROM lich_su_thanh_toan
GROUP BY
    DATE(thoi_gian AT TIME ZONE 'Asia/Ho_Chi_Minh'),
    loai_giao_dich,
    phuong_thuc
ORDER BY ngay DESC, loai_giao_dich, phuong_thuc;

COMMENT ON VIEW v_doi_soat_ngay IS 'Aggregate dòng tiền theo ngày. Nền tảng UC-21 Chốt Ca.';

-- ==============================================================
-- KIỂM TRA TOÀN VẸN (Chạy sau khi init để xác nhận schema đúng)
-- ==============================================================
-- SELECT COUNT(*) FROM nhan_vien;             -- Phải >= 1 (admin)
-- SELECT COUNT(*) FROM cau_hinh_he_thong;     -- Phải = 5
-- SELECT COUNT(*) FROM mau_trang_phuc;        -- Phải = 4 (nếu có seed)
-- SELECT COUNT(*) FROM phu_kien;              -- Phải = 4 (nếu có seed)

-- ==============================================================
-- CHÍNH SÁCH ARCHIVING (Ghi chú — implement sau)
-- Sau 2 năm: Di chuyển PHIEU_THUE COMPLETED/CANCELLED sang bảng
-- phieu_thue_archive để giữ bảng giao dịch active nhỏ.
-- ==============================================================