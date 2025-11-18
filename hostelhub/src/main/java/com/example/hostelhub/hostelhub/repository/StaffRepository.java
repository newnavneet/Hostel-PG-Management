package com.example.hostelhub.hostelhub.repository;

import com.example.hostelhub.hostelhub.model.Staff;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StaffRepository extends JpaRepository<Staff,Long> {
}
