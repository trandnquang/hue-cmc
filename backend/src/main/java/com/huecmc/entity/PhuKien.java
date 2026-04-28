package com.huecmc.entity;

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
