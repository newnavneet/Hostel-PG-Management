package com.example.hostelhub.hostelhub.repository;

import com.example.hostelhub.hostelhub.model.PG;
import org.springframework.data.jpa.repository.JpaRepository;


public interface PGRepository  extends JpaRepository<PG,Long> {
    // Loose Couple
}
