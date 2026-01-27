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

    public PG getPGById(Long id) {
        return pgRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("PG not found with id " + id));
    }

    public PG updatePG(Long id, PG pgDetails) {
        PG pg = getPGById(id);
        pg.setName(pgDetails.getName());
        pg.setAddress(pgDetails.getAddress());
        pg.setArea(pgDetails.getArea());
        pg.setCity(pgDetails.getCity());
        return pgRepository.save(pg);
    }

    public void deletePG(Long id) {
        pgRepository.deleteById(id);
    }
}
