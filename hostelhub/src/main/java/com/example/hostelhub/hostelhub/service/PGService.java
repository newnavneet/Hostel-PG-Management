package com.example.hostelhub.hostelhub.service;

import com.example.hostelhub.hostelhub.model.PG;
import com.example.hostelhub.hostelhub.repository.PGRepository;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class PGService {
    private final PGRepository pgRepository;

    public PGService(PGRepository pgRepository) {
        this.pgRepository = pgRepository;
    }

    public PG savePG(PG pg) {
        return pgRepository.save(pg);
    }

    public List<PG> getAllPGs() {
        return pgRepository.findAll();
    }
}
