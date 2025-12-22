package com.example.hostelhub.hostelhub.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Entity
public class Complaint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    private LocalDate dateRaised;

    private String status; // Pending, In Progress, Resolved

    @ManyToOne
    @JoinColumn(name = "tenant_id")
    @JsonBackReference(value = "tenant-complaints")
    private Tenant tenant;

    @ManyToOne
    @JoinColumn(name = "staff_id")
    @JsonBackReference(value = "staff-complaints")
    private Staff staff; // optional: staff assigned

    public Complaint() {

    }



    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDate getDateRaised() { return dateRaised; }
    public void setDateRaised(LocalDate dateRaised) { this.dateRaised = dateRaised; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Tenant getTenant() { return tenant; }
    public void setTenant(Tenant tenant) { this.tenant = tenant; }

    public Staff getStaff() { return staff; }
    public void setStaff(Staff staff) { this.staff = staff; }
}
