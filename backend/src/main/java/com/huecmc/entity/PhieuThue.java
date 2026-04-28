package com.huecmc.entity;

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
