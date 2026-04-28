package com.huecmc.controller;

import com.huecmc.dto.order.ReturnRequest;
import com.huecmc.entity.PhieuThue;
import com.huecmc.service.ReturnService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/returns")
@RequiredArgsConstructor
public class ReturnController {

    private final ReturnService returnService;

    @PostMapping("/process")
    public ResponseEntity<PhieuThue> processReturn(@Valid @RequestBody ReturnRequest request) {
        PhieuThue phieuThue = returnService.processReturn(request);
        return ResponseEntity.ok(phieuThue);
    }
}
