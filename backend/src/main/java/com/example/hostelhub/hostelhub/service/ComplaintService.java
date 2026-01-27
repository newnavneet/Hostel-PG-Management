package com.example.hostelhub.hostelhub.service;



import com.example.hostelhub.hostelhub.model.Complaint;
import com.example.hostelhub.hostelhub.model.Staff;
import com.example.hostelhub.hostelhub.model.Tenant;
import com.example.hostelhub.hostelhub.repository.ComplaintRepository;
import com.example.hostelhub.hostelhub.repository.StaffRepository;
import com.example.hostelhub.hostelhub.repository.TenantRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final TenantRepository tenantRepository;
    private final StaffRepository staffRepository;

    public ComplaintService(ComplaintRepository complaintRepository,
                            TenantRepository tenantRepository,
                            StaffRepository staffRepository) {
        this.complaintRepository = complaintRepository;
        this.tenantRepository = tenantRepository;
        this.staffRepository = staffRepository;
    }

    public Complaint saveComplaint(Complaint complaint, Long tenantId, Long staffId) {
        Tenant tenant = tenantRepository.findById(tenantId)
                .orElseThrow(() -> new RuntimeException("Tenant not found with id " + tenantId));
        complaint.setTenant(tenant);
        complaint.setDateRaised(LocalDate.now());
        complaint.setStatus("Pending");

        if (staffId != null) {
            Staff staff = staffRepository.findById(staffId)
                    .orElseThrow(() -> new RuntimeException("Staff not found with id " + staffId));
            complaint.setStaff(staff);
        }

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found with id " + id));
    }

    public void deleteComplaint(Long id) {
        complaintRepository.deleteById(id);
    }
}
