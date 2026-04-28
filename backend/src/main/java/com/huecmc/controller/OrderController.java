package com.huecmc.controller;

import com.huecmc.dto.order.CheckoutRequest;
import com.huecmc.entity.PhieuThue;
import com.huecmc.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/checkout")
    public ResponseEntity<PhieuThue> checkout(@Valid @RequestBody CheckoutRequest request) {
        PhieuThue phieuThue = orderService.checkout(request);
        return ResponseEntity.ok(phieuThue);
    }
}
