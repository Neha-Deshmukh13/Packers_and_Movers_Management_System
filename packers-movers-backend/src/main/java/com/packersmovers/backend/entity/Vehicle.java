package com.packersmovers.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "vehicles")
public class Vehicle {

    @Id
    private String id; // e.g., "veh-1"

    private String providerId;
    private String type;
    private String capacity;
    private String plate;
    private String status; // "Active", "Maintenance"

    public Vehicle() {
    }

    public Vehicle(String id, String providerId, String type, String capacity, String plate, String status) {
        this.id = id;
        this.providerId = providerId;
        this.type = type;
        this.capacity = capacity;
        this.plate = plate;
        this.status = status;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getProviderId() {
        return providerId;
    }

    public void setProviderId(String providerId) {
        this.providerId = providerId;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getCapacity() {
        return capacity;
    }

    public void setCapacity(String capacity) {
        this.capacity = capacity;
    }

    public String getPlate() {
        return plate;
    }

    public void setPlate(String plate) {
        this.plate = plate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
