package com.example.hostelhub.hostelhub.repository;

import com.example.hostelhub.hostelhub.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint,Long> {
}
