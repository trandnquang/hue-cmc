package com.huecmc.service;

import com.huecmc.dto.order.CheckoutItemDTO;
import com.huecmc.dto.order.CheckoutRequest;
import com.huecmc.entity.*;
import com.huecmc.repository.*;
import com.huecmc.security.CustomUserDetails;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private PhieuThueRepository phieuThueRepository;
    @Mock
    private ChiTietPhieuThueRepository chiTietPhieuThueRepository;
    @Mock
    private ChiTietPhuKienPhieuThueRepository chiTietPhuKienPhieuThueRepository;
    @Mock
    private TrangPhucVatLyRepository trangPhucVatLyRepository;
    @Mock
    private KhachHangRepository khachHangRepository;
    @Mock
    private SecurityContext securityContext;
    @Mock
    private Authentication authentication;

    @InjectMocks
    private OrderService orderService;

    private KhachHang mockKhachHang;
    private TrangPhucVatLy mockTrangPhuc;
    private NhanVien mockNhanVien;

    @BeforeEach
    void setUp() {
        mockKhachHang = new KhachHang();
        mockKhachHang.setId(UUID.randomUUID());

        MauTrangPhuc mauTrangPhuc = new MauTrangPhuc();
        mauTrangPhuc.setGiaThue(new BigDecimal("100000"));
        mauTrangPhuc.setGiaTriTaiSan(new BigDecimal("500000"));

        mockTrangPhuc = new TrangPhucVatLy();
        mockTrangPhuc.setBarcodeId("BC001");
        mockTrangPhuc.setTrangThai(ItemState.IN_STORE);
        mockTrangPhuc.setMauTrangPhuc(mauTrangPhuc);

        mockNhanVien = new NhanVien();
        mockNhanVien.setId(UUID.randomUUID());

        CustomUserDetails userDetails = new CustomUserDetails(mockNhanVien);

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getPrincipal()).thenReturn(userDetails);
        SecurityContextHolder.setContext(securityContext);
    }

    @Test
    void testCheckout_Success() {
        // Arrange
        CheckoutItemDTO itemReq = new CheckoutItemDTO();
        itemReq.setBarcode("BC001");

        CheckoutRequest request = new CheckoutRequest();
        request.setKhachHangId(mockKhachHang.getId());
        request.setNgayTraDuKien(LocalDateTime.now().plusDays(2));
        request.setTongTienCoc(new BigDecimal("50000"));
        request.setItems(List.of(itemReq));

        when(khachHangRepository.findById(request.getKhachHangId())).thenReturn(Optional.of(mockKhachHang));
        when(trangPhucVatLyRepository.findByBarcodeIdForUpdate("BC001")).thenReturn(Optional.of(mockTrangPhuc));
        when(phieuThueRepository.save(any())).thenAnswer(i -> i.getArguments()[0]);

        // Act
        PhieuThue result = orderService.checkout(request);

        // Assert
        assertNotNull(result);
        assertEquals(new BigDecimal("100000"), result.getTongTienThue()); // Calculated from mockTrangPhuc.getGiaThue
        assertEquals(new BigDecimal("50000"), result.getTongTienCoc());
        assertEquals(OrderStatus.ACTIVE, result.getTrangThai());

        // Verify state changed
        assertEquals(ItemState.RENTED, mockTrangPhuc.getTrangThai());
        verify(chiTietPhieuThueRepository, times(1)).saveAll(anyList());
    }
}
