package com.huecmc.repository;

import com.huecmc.entity.KhachHang;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface KhachHangRepository extends JpaRepository<KhachHang, UUID> {
    Optional<KhachHang> findBySoDienThoai(String soDienThoai);
}
