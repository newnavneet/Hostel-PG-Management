package com.example.hostelhub.hostelhub.service;

import com.example.hostelhub.hostelhub.model.Staff;
import com.example.hostelhub.hostelhub.repository.StaffRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StaffService {

    private final StaffRepository staffRepository;
    //private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public StaffService(StaffRepository staffRepository) {
        this.staffRepository = staffRepository;
    }

    public Staff saveStaff(Staff staff) {
        return staffRepository.save(staff);
    }

    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    public Staff getStaffById(Long id) {
        return staffRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found with id " + id));
    }

    public void deleteStaff(Long id) {
        staffRepository.deleteById(id);

//    }
//    public Staff login(String email, String rawPassword) {
//        Staff staff = staffRepository.findByEmail(email)
//                .orElseThrow(() -> new RuntimeException("Invalid email"));
//        if (!passwordEncoder.matches(rawPassword, staff.getPassword())) {
//            throw new RuntimeException("Invalid password");
//        }
//        return staff;
//    }
}
}
