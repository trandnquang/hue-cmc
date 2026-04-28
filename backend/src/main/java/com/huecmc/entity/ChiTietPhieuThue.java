package com.huecmc.entity;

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
