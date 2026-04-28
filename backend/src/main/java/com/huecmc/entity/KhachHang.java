package com.huecmc.entity;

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
