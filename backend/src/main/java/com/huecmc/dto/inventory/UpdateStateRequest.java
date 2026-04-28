package com.huecmc.dto.inventory;

import com.huecmc.entity.ItemState;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateStateRequest {
    @NotNull(message = "Trạng thái mới không được để trống")
    private ItemState newState;
    
    private String notes;
}
