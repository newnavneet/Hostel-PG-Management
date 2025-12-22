package com.example.hostelhub.hostelhub.controller;

import com.example.hostelhub.hostelhub.model.PG;
import com.example.hostelhub.hostelhub.service.PGService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pgs")
@CrossOrigin
public class PGController {

    private final PGService pgService;

    public PGController(PGService pgService) {
        this.pgService = pgService;
    }

    @PostMapping
    public ResponseEntity<PG> addPG(@Valid @RequestBody PG pg) {
        return ResponseEntity.status(HttpStatus.CREATED).body(pgService.savePG(pg));
    }

    @GetMapping
    public ResponseEntity<List<PG>> getAllPGs() {
        return ResponseEntity.ok(pgService.getAllPGs());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PG> getPGById(@PathVariable Long id) {
        return ResponseEntity.ok(pgService.getPGById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PG> updatePG(@PathVariable Long id, @Valid @RequestBody PG pg) {
        return ResponseEntity.ok(pgService.updatePG(id, pg));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePG(@PathVariable Long id) {
        pgService.deletePG(id);
        return ResponseEntity.ok(Map.of("message", "PG deleted successfully"));
    }
}
