package com.huecmc.repository;

import com.huecmc.entity.ChiTietPhuKienPhieuThue;
import com.huecmc.entity.ChiTietPhuKienPhieuThueId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChiTietPhuKienPhieuThueRepository extends JpaRepository<ChiTietPhuKienPhieuThue, ChiTietPhuKienPhieuThueId> {
}
