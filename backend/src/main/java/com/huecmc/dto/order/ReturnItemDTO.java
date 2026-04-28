package com.huecmc.dto.order;

import com.huecmc.entity.ReturnState;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReturnItemDTO {
    private String barcode;
    private ReturnState tinhTrangTra;
    private BigDecimal phiDenBu;
}
