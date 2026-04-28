package com.huecmc.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "chi_tiet_phu_kien_phieu_thue")
@IdClass(ChiTietPhuKienPhieuThueId.class)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChiTietPhuKienPhieuThue {
    @Id
    @Column(name = "phieu_thue_id")
    private UUID phieuThueId;

    @Id
    @Column(name = "phu_kien_id")
    private UUID phuKienId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phieu_thue_id", insertable = false, updatable = false)
    private PhieuThue phieuThue;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phu_kien_id", insertable = false, updatable = false)
    private PhuKien phuKien;

    @Column(name = "so_luong", nullable = false)
    private int soLuong;

    @Column(name = "gia_thue_snapshot", nullable = false)
    private BigDecimal giaThueSnapshot;

    @Column(name = "gia_coc_snapshot", nullable = false)
    private BigDecimal giaCocSnapshot;

    @Column(name = "gia_tri_tai_san_snapshot", nullable = false)
    private BigDecimal giaTriTaiSanSnapshot;

    @Column(name = "sl_tra_bt")
    private Integer slTraBt;

    @Column(name = "sl_tra_hu_hong")
    private Integer slTraHuHong;

    @Column(name = "sl_mat")
    private Integer slMat;

    @Column(name = "phi_den_bu_hu_hong")
    private BigDecimal phiDenBuHuHong;

    @Column(name = "phi_den_bu_mat")
    private BigDecimal phiDenBuMat;
}
