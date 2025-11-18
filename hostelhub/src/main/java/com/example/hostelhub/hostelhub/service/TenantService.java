package com.example.hostelhub.hostelhub.service;

import com.example.hostelhub.hostelhub.model.Room;
import com.example.hostelhub.hostelhub.model.Tenant;
import com.example.hostelhub.hostelhub.repository.RoomRepository;
import com.example.hostelhub.hostelhub.repository.TenantRepository;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class TenantService {
    private final TenantRepository tenantRepository;
    private final RoomRepository roomRepository;

    public TenantService(TenantRepository tenantRepository, RoomRepository roomRepository) {
        this.tenantRepository = tenantRepository;
        this.roomRepository = roomRepository;
    }

    // Add tenant and assign to room
    public Tenant saveTenant(Tenant tenant, Long roomId) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found with id " + roomId));
        tenant.setRoom(room);
        return tenantRepository.save(tenant);
    }

    public List<Tenant> getAllTenants() {
        return tenantRepository.findAll();
    }

    public Tenant getTenantById(Long id) {
        return tenantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tenant not found with id " + id));
    }

    public void deleteTenant(Long id) {
        tenantRepository.deleteById(id);
    }
}
