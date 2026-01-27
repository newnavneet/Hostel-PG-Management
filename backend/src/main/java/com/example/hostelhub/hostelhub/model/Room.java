package com.example.hostelhub.hostelhub.model;


import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

@Entity
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Room number is required")
    private String roomNumber;



    @NotNull(message = "Room type is required")
    @Enumerated(EnumType.STRING)
    private  RoomType type;
    // Single, Double, Triple
    @NotNull(message = "Rent is required")
    private Double rent;
    private boolean occupied = false;
    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL)
    @JsonManagedReference(value = "room-tenants")
    private List<Tenant> tenants;

    @ManyToOne
    @JoinColumn(name = "pg_id")
    @JsonBackReference(value = "pg-rooms")
    private PG pg;

    public Room(){

    }

    public List<Tenant> getTenants() {
        return tenants;
    }

    public void setTenants(List<Tenant> tenants) {
        this.tenants = tenants;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getRoomNumber() { return roomNumber; }
    public void setRoomNumber(String roomNumber) { this.roomNumber = roomNumber; }


    public RoomType getType() {return type;}
    public void setType(RoomType type) { this.type = type;
    }



    public double getRent() { return rent; }
    public void setRent(double rent) { this.rent = rent; }

    public boolean isOccupied() { return occupied; }
    public void setOccupied(boolean occupied) { this.occupied = occupied; }

    public PG getPg() { return pg; }
    public void setPg(PG pg) { this.pg = pg; }
}
