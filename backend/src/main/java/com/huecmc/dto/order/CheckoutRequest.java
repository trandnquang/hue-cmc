package com.huecmc.dto.order;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckoutRequest {
    @NotNull(message = "Khách hàng ID không được để trống")
    private UUID khachHangId;

    @NotNull(message = "Ngày trả dự kiến không được để trống")
    private LocalDateTime ngayTraDuKien;

    private BigDecimal tongTienCoc;

    private List<CheckoutItemDTO> items;
    private List<CheckoutAccessoryDTO> accessories;
}
