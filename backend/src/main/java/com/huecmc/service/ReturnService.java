package com.huecmc.service;

import com.huecmc.dto.order.ReturnAccessoryDTO;
import com.huecmc.dto.order.ReturnItemDTO;
import com.huecmc.dto.order.ReturnRequest;
import com.huecmc.entity.*;
import com.huecmc.exception.BusinessException;
import com.huecmc.exception.ResourceNotFoundException;
import com.huecmc.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ReturnService {

    private final PhieuThueRepository phieuThueRepository;
    private final ChiTietPhieuThueRepository chiTietPhieuThueRepository;
    private final ChiTietPhuKienPhieuThueRepository chiTietPhuKienPhieuThueRepository;
    private final TrangPhucVatLyRepository trangPhucVatLyRepository;
    private final PhuKienRepository phuKienRepository;

    @Transactional
    public PhieuThue processReturn(ReturnRequest request) {
        PhieuThue phieuThue = phieuThueRepository.findById(request.getPhieuThueId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy Phiếu Thuê ID: " + request.getPhieuThueId()));

        if (phieuThue.getTrangThai() != OrderStatus.ACTIVE && phieuThue.getTrangThai() != OrderStatus.UNSETTLED_DEBT) {
            throw new BusinessException("Chỉ có thể trả đồ cho phiếu thuê đang ACTIVE hoặc UNSETTLED_DEBT.");
        }

        BigDecimal tongPhiPhat = phieuThue.getTongPhiPhat() != null ? phieuThue.getTongPhiPhat() : BigDecimal.ZERO;

        if (request.getPhiPhatThem() != null) {
            tongPhiPhat = tongPhiPhat.add(request.getPhiPhatThem());
        }

        if (request.getItems() != null) {
            for (ReturnItemDTO itemDTO : request.getItems()) {
                ChiTietPhieuThueId id = new ChiTietPhieuThueId(phieuThue.getId(), itemDTO.getBarcode());
                ChiTietPhieuThue chiTiet = chiTietPhieuThueRepository.findById(id)
                        .orElseThrow(() -> new BusinessException("Trang phục " + itemDTO.getBarcode() + " không thuộc phiếu thuê này."));

                if (chiTiet.getTinhTrangTra() != null && chiTiet.getTinhTrangTra() != ReturnState.CHUA_TRA) {
                    continue; // Already returned
                }

                chiTiet.setTinhTrangTra(itemDTO.getTinhTrangTra());
                BigDecimal phiDenBu = itemDTO.getPhiDenBu() != null ? itemDTO.getPhiDenBu() : BigDecimal.ZERO;
                chiTiet.setPhiDenBu(phiDenBu);
                tongPhiPhat = tongPhiPhat.add(phiDenBu);

                chiTietPhieuThueRepository.save(chiTiet);

                // Update physical item state
                TrangPhucVatLy tp = chiTiet.getTrangPhucVatLy();
                if (itemDTO.getTinhTrangTra() == ReturnState.BINH_THUONG) {
                    tp.setTrangThai(ItemState.IN_STORE);
                } else if (itemDTO.getTinhTrangTra() == ReturnState.HU_HONG) {
                    tp.setTrangThai(ItemState.UNDER_REPAIR); 
                } else if (itemDTO.getTinhTrangTra() == ReturnState.MAT) {
                    tp.setTrangThai(ItemState.LOST);
                }
                trangPhucVatLyRepository.save(tp);
            }
        }

        if (request.getAccessories() != null) {
            for (ReturnAccessoryDTO accDTO : request.getAccessories()) {
                ChiTietPhuKienPhieuThueId id = new ChiTietPhuKienPhieuThueId(phieuThue.getId(), accDTO.getPhuKienId());
                ChiTietPhuKienPhieuThue chiTiet = chiTietPhuKienPhieuThueRepository.findById(id)
                        .orElseThrow(() -> new BusinessException("Phụ kiện không thuộc phiếu thuê này."));

                int returnedSoLuong = accDTO.getSlTraBt() + accDTO.getSlTraHuHong() + accDTO.getSlMat();
                int previousReturned = (chiTiet.getSlTraBt() != null ? chiTiet.getSlTraBt() : 0) +
                                       (chiTiet.getSlTraHuHong() != null ? chiTiet.getSlTraHuHong() : 0) +
                                       (chiTiet.getSlMat() != null ? chiTiet.getSlMat() : 0);
                                       
                if (previousReturned + returnedSoLuong > chiTiet.getSoLuong()) {
                    throw new BusinessException("Số lượng trả về vượt quá số lượng đã thuê.");
                }

                chiTiet.setSlTraBt((chiTiet.getSlTraBt() != null ? chiTiet.getSlTraBt() : 0) + accDTO.getSlTraBt());
                chiTiet.setSlTraHuHong((chiTiet.getSlTraHuHong() != null ? chiTiet.getSlTraHuHong() : 0) + accDTO.getSlTraHuHong());
                chiTiet.setSlMat((chiTiet.getSlMat() != null ? chiTiet.getSlMat() : 0) + accDTO.getSlMat());

                BigDecimal phiDenBuHuHong = accDTO.getPhiDenBuHuHong() != null ? accDTO.getPhiDenBuHuHong() : BigDecimal.ZERO;
                BigDecimal phiDenBuMat = accDTO.getPhiDenBuMat() != null ? accDTO.getPhiDenBuMat() : BigDecimal.ZERO;

                chiTiet.setPhiDenBuHuHong((chiTiet.getPhiDenBuHuHong() != null ? chiTiet.getPhiDenBuHuHong() : BigDecimal.ZERO).add(phiDenBuHuHong));
                chiTiet.setPhiDenBuMat((chiTiet.getPhiDenBuMat() != null ? chiTiet.getPhiDenBuMat() : BigDecimal.ZERO).add(phiDenBuMat));

                tongPhiPhat = tongPhiPhat.add(phiDenBuHuHong).add(phiDenBuMat);
                chiTietPhuKienPhieuThueRepository.save(chiTiet);

                PhuKien pk = chiTiet.getPhuKien();
                pk.setSoLuongTon(pk.getSoLuongTon() + accDTO.getSlTraBt());
                phuKienRepository.save(pk);
            }
        }

        phieuThue.setNgayTraThucTe(LocalDateTime.now());
        phieuThue.setTongPhiPhat(tongPhiPhat);
        
        BigDecimal tongTienThue = phieuThue.getTongTienThue() != null ? phieuThue.getTongTienThue() : BigDecimal.ZERO;
        BigDecimal tongTienCoc = phieuThue.getTongTienCoc() != null ? phieuThue.getTongTienCoc() : BigDecimal.ZERO;
        BigDecimal newDuNo = tongTienThue.add(tongPhiPhat).subtract(tongTienCoc);
        phieuThue.setDuNo(newDuNo);

        if (newDuNo.compareTo(BigDecimal.ZERO) > 0) {
            phieuThue.setTrangThai(OrderStatus.UNSETTLED_DEBT);
        } else {
            phieuThue.setTrangThai(OrderStatus.COMPLETED);
        }

        return phieuThueRepository.save(phieuThue);
    }
}
