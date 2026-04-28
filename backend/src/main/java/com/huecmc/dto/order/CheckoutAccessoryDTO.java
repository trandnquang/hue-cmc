package com.huecmc.dto.order;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckoutAccessoryDTO {
    @NotNull(message = "Phụ kiện ID không được để trống")
    private UUID phuKienId;

    @Min(value = 1, message = "Số lượng phải lớn hơn 0")
    private int soLuong;
}
