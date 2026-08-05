package com.packersmovers.backend.service;

import com.packersmovers.backend.entity.Vehicle;
import com.packersmovers.backend.repository.VehicleRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class VehicleService {

    private final VehicleRepository vehicleRepository;

    public VehicleService(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }

    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public List<Vehicle> getVehiclesByProvider(String providerId) {
        return vehicleRepository.findByProviderId(providerId);
    }

    public Optional<Vehicle> getVehicleById(String id) {
        return vehicleRepository.findById(id);
    }

    public Vehicle addVehicle(Vehicle vehicle) {
        if (vehicle.getId() == null || vehicle.getId().isBlank()) {
            vehicle.setId("veh-" + (100 + new Random().nextInt(900)));
        }
        if (vehicle.getStatus() == null) vehicle.setStatus("Active");
        return vehicleRepository.save(vehicle);
    }

    public Vehicle updateVehicle(String id, Vehicle updates) {
        return vehicleRepository.findById(id).map(existing -> {
            if (updates.getType() != null) existing.setType(updates.getType());
            if (updates.getCapacity() != null) existing.setCapacity(updates.getCapacity());
            if (updates.getPlate() != null) existing.setPlate(updates.getPlate());
            if (updates.getStatus() != null) existing.setStatus(updates.getStatus());
            return vehicleRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Vehicle not found with id " + id));
    }

    public void deleteVehicle(String id) {
        vehicleRepository.deleteById(id);
    }
}
