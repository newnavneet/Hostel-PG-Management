package com.example.hostelhub.hostelhub.repository;

import com.example.hostelhub.hostelhub.model.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface  TenantRepository extends JpaRepository<Tenant, Long> {
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
}
