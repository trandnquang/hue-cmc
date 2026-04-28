package com.huecmc.controller;

import com.huecmc.dto.inventory.UpdateStateRequest;
import com.huecmc.entity.TrangPhucVatLy;
import com.huecmc.service.InventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    @PutMapping("/{barcodeId}/state")
    public ResponseEntity<TrangPhucVatLy> updateItemState(
            @PathVariable String barcodeId,
            @Valid @RequestBody UpdateStateRequest request) {
        TrangPhucVatLy updatedItem = inventoryService.updateState(barcodeId, request);
        return ResponseEntity.ok(updatedItem);
    }
}
