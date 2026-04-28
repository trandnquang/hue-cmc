package com.huecmc.repository;

import com.huecmc.entity.PhuKien;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface PhuKienRepository extends JpaRepository<PhuKien, UUID> {
}
