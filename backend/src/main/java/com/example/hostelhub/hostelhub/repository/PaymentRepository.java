package com.example.hostelhub.hostelhub.repository;

import com.example.hostelhub.hostelhub.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

}
