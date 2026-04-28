package com.huecmc.controller;

import com.huecmc.dto.report.DailyReconciliationDTO;
import com.huecmc.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/daily-reconciliation")
    public ResponseEntity<DailyReconciliationDTO> getDailyReconciliation(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        
        if (date == null) {
            date = LocalDate.now();
        }
        
        DailyReconciliationDTO report = reportService.getDailyReconciliation(date);
        return ResponseEntity.ok(report);
    }
}
