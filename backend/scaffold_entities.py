import os

entities_dir = "backend/src/main/java/com/huecmc/backend/entity"
os.makedirs(entities_dir, exist_ok=True)

entities = {
    "NhanVienRole": """package com.huecmc.entity;

public enum NhanVienRole {
    LETAN, THUKHO, QUANLY
}
""",
    "ItemState": """package com.huecmc.entity;

public enum ItemState {
    IN_STORE, RENTED, AWAITING_INSPECTION, PENDING_RETRIEVAL, WASHING, UNDER_REPAIR, DAMAGED
}
""",
    "OrderStatus": """package com.huecmc.entity;

public enum OrderStatus {
    ACTIVE, COMPLETED, CANCELLED, FORCE_CLOSED, UNSETTLED_DEBT
}
""",
    "PaymentDirection": """package com.huecmc.entity;

public enum PaymentDirection {
    THU, CHI
}
""",
    "PaymentMethod": """package com.huecmc.entity;

public enum PaymentMethod {
    TIEN_MAT, CHUYEN_KHOAN
}
""",
    "ReturnState": """package com.huecmc.entity;

public enum ReturnState {
    BINH_THUONG, HU_HONG, MAT
}
""",
    "NhanVien": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "nhan_vien")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NhanVien {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false, length = 50)
    private String username;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "ho_ten", nullable = false, length = 100)
    private String hoTen;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NhanVienRole role;

    @Column(name = "is_active", nullable = false)
    private boolean isActive = true;

    @Column(name = "is_deleted", nullable = false)
    private boolean isDeleted = false;

    @Column(name = "failed_attempts", nullable = false)
    private int failedAttempts = 0;

    @Column(name = "lock_until")
    private LocalDateTime lockUntil;
}
""",
    "KhachHang": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "khach_hang")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class KhachHang {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "so_dien_thoai", unique = true, nullable = false, length = 20)
    private String soDienThoai;

    @Column(name = "ho_ten", nullable = false, length = 100)
    private String hoTen;

    @Column(name = "cccd_text", columnDefinition = "TEXT")
    private String cccdText;

    @Column(name = "diem_uy_tin", nullable = false)
    private int diemUyTin = 0;

    @Column(name = "is_blacklisted", nullable = false)
    private boolean isBlacklisted = false;

    @Column(name = "blacklist_reason", columnDefinition = "TEXT")
    private String blacklistReason;

    @Column(name = "blacklisted_at")
    private LocalDateTime blacklistedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "blacklisted_by")
    private NhanVien blacklistedBy;
}
""",
    "MauTrangPhuc": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "mau_trang_phuc")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MauTrangPhuc {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "ten_mau", nullable = false)
    private String tenMau;

    @Column(name = "phan_loai", nullable = false)
    private String phanLoai;

    @Column(name = "gia_thue", nullable = false)
    private BigDecimal giaThue;

    @Column(name = "gia_tri_tai_san", nullable = false)
    private BigDecimal giaTriTaiSan;

    @Column(name = "is_deleted", nullable = false)
    private boolean isDeleted = false;
}
""",
    "TrangPhucVatLy": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "trang_phuc_vat_ly")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TrangPhucVatLy {
    @Id
    @Column(name = "barcode_id", length = 30)
    private String barcodeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mau_trang_phuc_id", nullable = false)
    private MauTrangPhuc mauTrangPhuc;

    @Column(name = "kich_co", nullable = false, length = 10)
    private String kichCo;

    @Enumerated(EnumType.STRING)
    @Column(name = "trang_thai", nullable = false)
    private ItemState trangThai = ItemState.IN_STORE;

    @Column(name = "ghi_chu_loi", columnDefinition = "TEXT")
    private String ghiChuLoi;
}
""",
    "PhuKien": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "phu_kien")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PhuKien {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "ten_phu_kien", nullable = false)
    private String tenPhuKien;

    @Column(name = "phan_loai", nullable = false)
    private String phanLoai;

    @Column(name = "gia_thue", nullable = false)
    private BigDecimal giaThue;

    @Column(name = "gia_tri_tai_san", nullable = false)
    private BigDecimal giaTriTaiSan;

    @Column(name = "so_luong_ton", nullable = false)
    private int soLuongTon;

    @Version
    private int version;

    @Column(name = "is_deleted", nullable = false)
    private boolean isDeleted = false;
}
""",
    "CauHinhHeThong": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "cau_hinh_he_thong")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CauHinhHeThong {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "ten_tham_so", unique = true, nullable = false)
    private String tenThamSo;

    @Column(name = "gia_tri", nullable = false)
    private BigDecimal giaTri;

    @Column(name = "mo_ta", columnDefinition = "TEXT")
    private String moTa;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cap_nhat_boi")
    private NhanVien capNhatBoi;

    @Column(name = "cap_nhat_luc")
    private LocalDateTime capNhatLuc;
}
""",
    "PhieuThue": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "phieu_thue")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PhieuThue {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "khach_hang_id", nullable = false)
    private KhachHang khachHang;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "nhan_vien_id", nullable = false)
    private NhanVien nhanVien;

    @Column(name = "ngay_tao", nullable = false)
    private LocalDateTime ngayTao;

    @Column(name = "ngay_tra_du_kien", nullable = false)
    private LocalDateTime ngayTraDuKien;

    @Column(name = "ngay_tra_thuc_te")
    private LocalDateTime ngayTraThucTe;

    @Column(name = "tong_tien_coc", nullable = false)
    private BigDecimal tongTienCoc;

    @Column(name = "tong_tien_thue", nullable = false)
    private BigDecimal tongTienThue;

    @Column(name = "tong_phi_phat", nullable = false)
    private BigDecimal tongPhiPhat;

    @Column(name = "du_no")
    private BigDecimal duNo;

    @Enumerated(EnumType.STRING)
    @Column(name = "trang_thai", nullable = false)
    private OrderStatus trangThai;

    @Column(name = "ly_do_huy", columnDefinition = "TEXT")
    private String lyDoHuy;
}
""",
    "ChiTietPhieuThueId": """package com.huecmc.entity;

import lombok.*;

import java.io.Serializable;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class ChiTietPhieuThueId implements Serializable {
    private UUID phieuThueId;
    private String barcodeId;
}
""",
    "ChiTietPhieuThue": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "chi_tiet_phieu_thue")
@IdClass(ChiTietPhieuThueId.class)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChiTietPhieuThue {
    @Id
    @Column(name = "phieu_thue_id")
    private UUID phieuThueId;

    @Id
    @Column(name = "barcode_id")
    private String barcodeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phieu_thue_id", insertable = false, updatable = false)
    private PhieuThue phieuThue;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "barcode_id", insertable = false, updatable = false)
    private TrangPhucVatLy trangPhucVatLy;

    @Column(name = "gia_thue_snapshot", nullable = false)
    private BigDecimal giaThueSnapshot;

    @Column(name = "gia_coc_snapshot", nullable = false)
    private BigDecimal giaCocSnapshot;

    @Column(name = "tinh_trang_truoc_thue", columnDefinition = "TEXT")
    private String tinhTrangTruocThue;

    @Enumerated(EnumType.STRING)
    @Column(name = "tinh_trang_tra")
    private ReturnState tinhTrangTra;

    @Column(name = "phi_den_bu")
    private BigDecimal phiDenBu;
}
""",
    "LichSuThanhToan": """package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "lich_su_thanh_toan")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LichSuThanhToan {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phieu_thue_id", nullable = false)
    private PhieuThue phieuThue;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "nhan_vien_id", nullable = false)
    private NhanVien nhanVien;

    @Enumerated(EnumType.STRING)
    @Column(name = "loai_giao_dich", nullable = false)
    private PaymentDirection loaiGiaoDich;

    @Enumerated(EnumType.STRING)
    @Column(name = "phuong_thuc", nullable = false)
    private PaymentMethod phuongThuc;

    @Column(name = "so_tien", nullable = false)
    private BigDecimal soTien;

    @Column(name = "ghi_chu", columnDefinition = "TEXT")
    private String ghiChu;

    @Column(name = "thoi_gian", nullable = false)
    private LocalDateTime thoiGian;
}
"""
}

for name, content in entities.items():
    with open(f"{entities_dir}/{name}.java", "w") as f:
        f.write(content)

print("Entities created successfully!")
