package com.huecmc.service;

import com.huecmc.dto.report.DailyReconciliationDTO;
import com.huecmc.entity.LichSuThanhToan;
import com.huecmc.entity.PaymentDirection;
import com.huecmc.repository.LichSuThanhToanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final LichSuThanhToanRepository lichSuThanhToanRepository;

    @Transactional(readOnly = true)
    public DailyReconciliationDTO getDailyReconciliation(LocalDate date) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.plusDays(1).atStartOfDay();

        List<LichSuThanhToan> payments = lichSuThanhToanRepository.findByThoiGianBetween(startOfDay, endOfDay);

        BigDecimal totalIn = BigDecimal.ZERO;
        BigDecimal totalOut = BigDecimal.ZERO;

        Map<String, BigDecimal> inByMethod = new HashMap<>();
        Map<String, BigDecimal> outByMethod = new HashMap<>();

        for (LichSuThanhToan payment : payments) {
            String method = payment.getPhuongThuc().name();
            BigDecimal amount = payment.getSoTien();

            if (payment.getLoaiGiaoDich() == PaymentDirection.THU) {
                totalIn = totalIn.add(amount);
                inByMethod.put(method, inByMethod.getOrDefault(method, BigDecimal.ZERO).add(amount));
            } else if (payment.getLoaiGiaoDich() == PaymentDirection.CHI) {
                totalOut = totalOut.add(amount);
                outByMethod.put(method, outByMethod.getOrDefault(method, BigDecimal.ZERO).add(amount));
            }
        }

        return DailyReconciliationDTO.builder()
                .date(date)
                .totalIn(totalIn)
                .totalOut(totalOut)
                .netRevenue(totalIn.subtract(totalOut))
                .inByMethod(inByMethod)
                .outByMethod(outByMethod)
                .build();
    }
}
