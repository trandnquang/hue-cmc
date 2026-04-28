package com.huecmc.dto.order;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReturnAccessoryDTO {
    private UUID phuKienId;
    private int slTraBt;
    private int slTraHuHong;
    private int slMat;
    private BigDecimal phiDenBuHuHong;
    private BigDecimal phiDenBuMat;
}
