package com.huecmc.repository;

import com.huecmc.entity.TrangPhucVatLy;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TrangPhucVatLyRepository extends JpaRepository<TrangPhucVatLy, String> {
    
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT t FROM TrangPhucVatLy t WHERE t.barcodeId = :barcodeId")
    Optional<TrangPhucVatLy> findByBarcodeIdForUpdate(@Param("barcodeId") String barcodeId);

    java.util.List<TrangPhucVatLy> findAllByTrangThai(com.huecmc.entity.ItemState trangThai);
}
