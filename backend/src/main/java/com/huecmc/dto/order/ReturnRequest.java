package com.huecmc.dto.order;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReturnRequest {
    @NotNull(message = "PhieuThue ID không được để trống")
    private UUID phieuThueId;
    
    private BigDecimal phiPhatThem;

    private List<ReturnItemDTO> items;
    private List<ReturnAccessoryDTO> accessories;
}
