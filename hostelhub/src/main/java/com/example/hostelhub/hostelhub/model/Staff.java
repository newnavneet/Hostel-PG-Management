package com.example.hostelhub.hostelhub.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.util.List;

@Entity
public class Staff {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Staff name is required")
    private String name;

    private String role; // Example: Caretaker, Manager, Cleaner

    private String phone;

    private String email;

    @OneToMany(mappedBy = "staff")
    private List<Complaint> assignedComplaints;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public List<Complaint> getAssignedComplaints() { return assignedComplaints; }
    public void setAssignedComplaints(List<Complaint> assignedComplaints)
    { this.assignedComplaints = assignedComplaints;
    }
}
