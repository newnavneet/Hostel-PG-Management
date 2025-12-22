package com.example.hostelhub.hostelhub.controller;



import com.example.hostelhub.hostelhub.model.Tenant;
import com.example.hostelhub.hostelhub.service.TenantService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
@RestController
@RequestMapping("/api/tenant")
public class TenantController {

    private final TenantService tenantService;

    public TenantController(TenantService tenantService) {
        this.tenantService = tenantService;
    }

    @PostMapping
    public ResponseEntity<Tenant> create(@Valid @RequestBody Tenant tenant,
                                            @RequestParam Long roomId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(tenantService.saveTenant(tenant, roomId));
    }

    @GetMapping
    public ResponseEntity<List<Tenant>> getAll() {
        return ResponseEntity.ok(tenantService.getAllTenants());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tenant> getOne(@PathVariable Long id) {
        return ResponseEntity.ok(tenantService.getById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        tenantService.deleteTenant(id);
        return ResponseEntity.ok(Map.of("message", "Tenant deleted (soft delete)"));
    }
}
