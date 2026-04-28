package com.huecmc.entity;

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
