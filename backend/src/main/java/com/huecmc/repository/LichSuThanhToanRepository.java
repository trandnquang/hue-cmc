package com.huecmc.repository;

import com.huecmc.entity.LichSuThanhToan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface LichSuThanhToanRepository extends JpaRepository<LichSuThanhToan, UUID> {
    
    @Query("SELECT l FROM LichSuThanhToan l WHERE l.thoiGian >= :startDate AND l.thoiGian < :endDate")
    List<LichSuThanhToan> findByThoiGianBetween(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
}
