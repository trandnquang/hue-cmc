package com.huecmc.service;

import com.huecmc.dto.order.ReturnItemDTO;
import com.huecmc.dto.order.ReturnRequest;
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
class ReturnServiceTest {

    @Mock
    private PhieuThueRepository phieuThueRepository;
    @Mock
    private ChiTietPhieuThueRepository chiTietPhieuThueRepository;
    @Mock
    private ChiTietPhuKienPhieuThueRepository chiTietPhuKienPhieuThueRepository;
    @Mock
    private TrangPhucVatLyRepository trangPhucVatLyRepository;
    @Mock
    private PhuKienRepository phuKienRepository;
    @Mock
    private SecurityContext securityContext;
    @Mock
    private Authentication authentication;

    @InjectMocks
    private ReturnService returnService;

    private PhieuThue mockPhieuThue;
    private ChiTietPhieuThue mockChiTiet;
    private TrangPhucVatLy mockTrangPhuc;
    private NhanVien mockNhanVien;

    @BeforeEach
    void setUp() {
        mockPhieuThue = new PhieuThue();
        mockPhieuThue.setId(UUID.randomUUID());
        mockPhieuThue.setTrangThai(OrderStatus.ACTIVE);
        mockPhieuThue.setTongTienThue(new BigDecimal("100000"));
        mockPhieuThue.setTongTienCoc(new BigDecimal("100000"));
        mockPhieuThue.setDuNo(new BigDecimal("50000"));

        mockTrangPhuc = new TrangPhucVatLy();
        mockTrangPhuc.setBarcodeId("BC001");
        mockTrangPhuc.setTrangThai(ItemState.RENTED);

        mockChiTiet = new ChiTietPhieuThue();
        mockChiTiet.setPhieuThueId(mockPhieuThue.getId());
        mockChiTiet.setBarcodeId("BC001");
        mockChiTiet.setPhieuThue(mockPhieuThue);
        mockChiTiet.setTrangPhucVatLy(mockTrangPhuc);
        mockChiTiet.setTinhTrangTra(ReturnState.CHUA_TRA);
        mockChiTiet.setGiaThueSnapshot(new BigDecimal("100000"));
        mockChiTiet.setGiaCocSnapshot(new BigDecimal("50000"));

        mockNhanVien = new NhanVien();
        mockNhanVien.setId(UUID.randomUUID());

        CustomUserDetails userDetails = new CustomUserDetails(mockNhanVien);

        lenient().when(securityContext.getAuthentication()).thenReturn(authentication);
        lenient().when(authentication.getPrincipal()).thenReturn(userDetails);
        SecurityContextHolder.setContext(securityContext);
    }

    @Test
    void testProcessReturn_Success() {
        // Arrange
        ReturnItemDTO itemReq = new ReturnItemDTO();
        itemReq.setBarcode("BC001");
        itemReq.setTinhTrangTra(ReturnState.BINH_THUONG);
        itemReq.setPhiDenBu(BigDecimal.ZERO);

        ReturnRequest request = new ReturnRequest();
        request.setPhieuThueId(mockPhieuThue.getId());
        request.setPhiPhatThem(BigDecimal.ZERO);
        request.setItems(List.of(itemReq));

        when(phieuThueRepository.findById(request.getPhieuThueId())).thenReturn(Optional.of(mockPhieuThue));
        when(chiTietPhieuThueRepository.findById(any(ChiTietPhieuThueId.class)))
                .thenReturn(Optional.of(mockChiTiet));
        when(phieuThueRepository.save(any())).thenAnswer(i -> i.getArguments()[0]);

        // Act
        PhieuThue result = returnService.processReturn(request);

        // Assert
        assertNotNull(result);
        assertEquals(OrderStatus.COMPLETED, result.getTrangThai());
        assertEquals(ItemState.IN_STORE, mockTrangPhuc.getTrangThai());
        assertEquals(ReturnState.BINH_THUONG, mockChiTiet.getTinhTrangTra());
    }
}
