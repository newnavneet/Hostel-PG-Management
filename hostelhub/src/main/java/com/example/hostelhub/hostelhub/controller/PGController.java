package com.example.hostelhub.hostelhub.controller;


import com.example.hostelhub.hostelhub.model.PG;
import com.example.hostelhub.hostelhub.service.PGService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pgs")
@CrossOrigin
public class PGController {
    private final PGService pgService;

    public PGController(PGService pgService) {
        this.pgService = pgService;
    }

    @PostMapping
    public PG addPG(@RequestBody PG pg) {
        return pgService.savePG(pg);
    }

    @GetMapping
    public List<PG> getAllPGs() {
        return pgService.getAllPGs();
    }
}