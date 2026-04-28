package com.huecmc.service;

import com.huecmc.dto.order.CheckoutAccessoryDTO;
import com.huecmc.dto.order.CheckoutItemDTO;
import com.huecmc.dto.order.CheckoutRequest;
import com.huecmc.entity.*;
import com.huecmc.exception.BusinessException;
import com.huecmc.exception.ResourceNotFoundException;
import com.huecmc.repository.*;
import com.huecmc.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final PhieuThueRepository phieuThueRepository;
    private final KhachHangRepository khachHangRepository;
    private final TrangPhucVatLyRepository trangPhucVatLyRepository;
    private final PhuKienRepository phuKienRepository;
    private final ChiTietPhieuThueRepository chiTietPhieuThueRepository;
    private final ChiTietPhuKienPhieuThueRepository chiTietPhuKienPhieuThueRepository;

    @Transactional
    public PhieuThue checkout(CheckoutRequest request) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        NhanVien nhanVien = userDetails.getNhanVien();

        KhachHang khachHang = khachHangRepository.findById(request.getKhachHangId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách hàng với ID: " + request.getKhachHangId()));

        BigDecimal tongTienThue = BigDecimal.ZERO;
        BigDecimal tongTienCoc = request.getTongTienCoc() != null ? request.getTongTienCoc() : BigDecimal.ZERO;

        PhieuThue phieuThue = PhieuThue.builder()
                .khachHang(khachHang)
                .nhanVien(nhanVien)
                .ngayTao(LocalDateTime.now())
                .ngayTraDuKien(request.getNgayTraDuKien())
                .tongTienCoc(tongTienCoc)
                .tongTienThue(BigDecimal.ZERO) 
                .tongPhiPhat(BigDecimal.ZERO)
                .duNo(BigDecimal.ZERO)
                .trangThai(OrderStatus.ACTIVE)
                .build();
        
        phieuThue = phieuThueRepository.save(phieuThue);

        List<ChiTietPhieuThue> chiTietList = new ArrayList<>();
        if (request.getItems() != null) {
            for (CheckoutItemDTO item : request.getItems()) {
                TrangPhucVatLy trangPhucVatLy = trangPhucVatLyRepository.findByBarcodeIdForUpdate(item.getBarcode())
                        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy trang phục với barcode: " + item.getBarcode()));
                
                if (trangPhucVatLy.getTrangThai() != ItemState.IN_STORE) {
                    throw new BusinessException("Trang phục với barcode " + item.getBarcode() + " không có sẵn tại cửa hàng.");
                }
                
                trangPhucVatLy.setTrangThai(ItemState.RENTED);
                trangPhucVatLyRepository.save(trangPhucVatLy);

                BigDecimal donGiaThue = trangPhucVatLy.getMauTrangPhuc().getGiaThue();
                BigDecimal giaTriTaiSan = trangPhucVatLy.getMauTrangPhuc().getGiaTriTaiSan();
                tongTienThue = tongTienThue.add(donGiaThue);

                ChiTietPhieuThue chiTiet = ChiTietPhieuThue.builder()
                        .phieuThueId(phieuThue.getId())
                        .barcodeId(trangPhucVatLy.getBarcodeId())
                        .phieuThue(phieuThue)
                        .trangPhucVatLy(trangPhucVatLy)
                        .giaThueSnapshot(donGiaThue)
                        .giaCocSnapshot(giaTriTaiSan)
                        .tinhTrangTra(ReturnState.CHUA_TRA)
                        .build();
                chiTietList.add(chiTiet);
            }
        }

        List<ChiTietPhuKienPhieuThue> phuKienList = new ArrayList<>();
        if (request.getAccessories() != null) {
            for (CheckoutAccessoryDTO accessory : request.getAccessories()) {
                PhuKien phuKien = phuKienRepository.findById(accessory.getPhuKienId())
                        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy phụ kiện với ID: " + accessory.getPhuKienId()));
                
                if (phuKien.getSoLuongTon() < accessory.getSoLuong()) {
                    throw new BusinessException("Phụ kiện " + phuKien.getTenPhuKien() + " không đủ số lượng tồn.");
                }

                phuKien.setSoLuongTon(phuKien.getSoLuongTon() - accessory.getSoLuong());
                phuKienRepository.save(phuKien);

                BigDecimal donGiaThue = phuKien.getGiaThue();
                BigDecimal giaTriTaiSan = phuKien.getGiaTriTaiSan();
                tongTienThue = tongTienThue.add(donGiaThue.multiply(BigDecimal.valueOf(accessory.getSoLuong())));

                ChiTietPhuKienPhieuThue chiTietPK = ChiTietPhuKienPhieuThue.builder()
                        .phieuThueId(phieuThue.getId())
                        .phuKienId(phuKien.getId())
                        .phieuThue(phieuThue)
                        .phuKien(phuKien)
                        .soLuong(accessory.getSoLuong())
                        .giaThueSnapshot(donGiaThue)
                        .giaCocSnapshot(giaTriTaiSan)
                        .giaTriTaiSanSnapshot(giaTriTaiSan)
                        .build();
                phuKienList.add(chiTietPK);
            }
        }

        phieuThue.setTongTienThue(tongTienThue);
        phieuThue.setDuNo(tongTienThue.subtract(tongTienCoc));

        chiTietPhieuThueRepository.saveAll(chiTietList);
        chiTietPhuKienPhieuThueRepository.saveAll(phuKienList);
        
        return phieuThueRepository.save(phieuThue);
    }
}
