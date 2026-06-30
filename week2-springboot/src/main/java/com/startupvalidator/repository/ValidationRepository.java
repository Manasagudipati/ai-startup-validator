package com.startupvalidator.repository;

import com.startupvalidator.model.Validation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ValidationRepository extends JpaRepository<Validation, Long> {
    List<Validation> findBySectorOrderByCreatedAtDesc(String sector);
    List<Validation> findTop10ByOrderByCreatedAtDesc();
}
