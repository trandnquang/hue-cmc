package com.huecmc.entity;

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
