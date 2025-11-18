package com.example.hostelhub.hostelhub.service;

import com.example.hostelhub.hostelhub.model.Payment;
import com.example.hostelhub.hostelhub.model.Tenant;
import com.example.hostelhub.hostelhub.repository.PaymentRepository;
import com.example.hostelhub.hostelhub.repository.TenantRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepository;
    private final TenantRepository tenantRepository;

    public PaymentService(PaymentRepository paymentRepository, TenantRepository tenantRepository) {
        this.paymentRepository = paymentRepository;
        this.tenantRepository = tenantRepository;
    }

    // Add payment for a tenant
    public Payment savePayment(Payment payment, Long tenantId) {
        Tenant tenant = tenantRepository.findById(tenantId)
                .orElseThrow(() -> new RuntimeException("Tenant not found with id " + tenantId));
        payment.setTenant(tenant);
        return paymentRepository.save(payment);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id " + id));
    }

    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}