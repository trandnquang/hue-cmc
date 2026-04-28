package com.huecmc.repository;

import com.huecmc.entity.ChiTietPhieuThue;
import com.huecmc.entity.ChiTietPhieuThueId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChiTietPhieuThueRepository extends JpaRepository<ChiTietPhieuThue, ChiTietPhieuThueId> {
}
