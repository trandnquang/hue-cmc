package com.huecmc.entity;

import lombok.*;

import java.io.Serializable;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class ChiTietPhuKienPhieuThueId implements Serializable {
    private UUID phieuThueId;
    private UUID phuKienId;
}
