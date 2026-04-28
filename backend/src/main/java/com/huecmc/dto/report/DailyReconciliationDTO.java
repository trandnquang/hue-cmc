package com.huecmc.dto.report;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyReconciliationDTO {
    private LocalDate date;
    private BigDecimal totalIn;
    private BigDecimal totalOut;
    private BigDecimal netRevenue;
    
    // Breakdown by payment method
    private Map<String, BigDecimal> inByMethod;
    private Map<String, BigDecimal> outByMethod;
}
