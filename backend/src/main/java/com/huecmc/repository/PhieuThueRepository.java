package com.huecmc.repository;

import com.huecmc.entity.PhieuThue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface PhieuThueRepository extends JpaRepository<PhieuThue, UUID> {
}
