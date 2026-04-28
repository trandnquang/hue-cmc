package com.huecmc.entity;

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
