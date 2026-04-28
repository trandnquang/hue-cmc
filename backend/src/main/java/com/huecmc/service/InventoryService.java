package com.huecmc.service;

import com.huecmc.dto.inventory.UpdateStateRequest;
import com.huecmc.entity.ItemState;
import com.huecmc.entity.TrangPhucVatLy;
import com.huecmc.exception.BusinessException;
import com.huecmc.exception.ResourceNotFoundException;
import com.huecmc.repository.TrangPhucVatLyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final TrangPhucVatLyRepository trangPhucVatLyRepository;

    @Transactional
    public TrangPhucVatLy updateState(String barcodeId, UpdateStateRequest request) {
        TrangPhucVatLy item = trangPhucVatLyRepository.findByBarcodeIdForUpdate(barcodeId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy trang phục vật lý với barcode: " + barcodeId));

        ItemState currentState = item.getTrangThai();
        ItemState newState = request.getNewState();

        if (currentState == newState) {
            return item;
        }

        // Prevent updating state via Kanban if the item is currently RENTED
        // Rented items must be processed via the Return Flow.
        if (currentState == ItemState.RENTED) {
            throw new BusinessException("Trang phục đang được thuê, không thể thay đổi trạng thái qua Kanban.");
        }

        // Prevent setting state to RENTED via Kanban.
        // Items must be rented via POS Checkout.
        if (newState == ItemState.RENTED) {
            throw new BusinessException("Không thể chuyển trạng thái sang RENTED qua Kanban. Vui lòng sử dụng chức năng POS.");
        }

        item.setTrangThai(newState);
        // Notes could be saved to a log if a log entity exists.
        
        return trangPhucVatLyRepository.save(item);
    }
}
