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


    public Tenant saveTenant(Tenant tenant, Long roomId) {


        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found with id" + roomId));
        if (tenant.getAge() < 18) {
            throw new RuntimeException("Tenant must be at least 18 years old");
        }
        tenant.setRoom(room);
        room.setOccupied(true);
        return tenantRepository.save(tenant);
    }

    public List<Tenant> getAllTenants() {
        return tenantRepository.findAll();
    }

    public Tenant getById(Long id) {
        return tenantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tenant not found" + id));
    }
    public void deleteTenant(Long id) {
        Tenant tenant  = getById(id);
        tenant.setActive(false); // soft delete
        tenantRepository.save(tenant);
    }
}




