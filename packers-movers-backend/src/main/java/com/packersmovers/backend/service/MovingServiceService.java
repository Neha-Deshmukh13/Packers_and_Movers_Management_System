package com.packersmovers.backend.service;

import com.packersmovers.backend.entity.MovingService;
import com.packersmovers.backend.repository.MovingServiceRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class MovingServiceService {

    private final MovingServiceRepository serviceRepository;

    public MovingServiceService(MovingServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    public List<MovingService> getAllServices() {
        return serviceRepository.findAll();
    }

    public List<MovingService> getServicesByProvider(String providerId) {
        return serviceRepository.findByProviderId(providerId);
    }

    public List<MovingService> getServicesByCategory(String categoryId) {
        return serviceRepository.findByCategoryId(categoryId);
    }

    public Optional<MovingService> getServiceById(String id) {
        return serviceRepository.findById(id);
    }

    public MovingService createService(MovingService service) {
        if (service.getId() == null || service.getId().isBlank()) {
            service.setId("svc-" + (100 + new Random().nextInt(900)));
        }
        if (service.getRating() == null) service.setRating(5.0);
        if (service.getReviews() == null) service.setReviews(0);
        return serviceRepository.save(service);
    }

    public MovingService updateService(String id, MovingService updates) {
        return serviceRepository.findById(id).map(existing -> {
            if (updates.getName() != null) existing.setName(updates.getName());
            if (updates.getDescription() != null) existing.setDescription(updates.getDescription());
            if (updates.getPrice() != null) existing.setPrice(updates.getPrice());
            if (updates.getDuration() != null) existing.setDuration(updates.getDuration());
            if (updates.getCategoryId() != null) existing.setCategoryId(updates.getCategoryId());
            return serviceRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Service not found with id " + id));
    }

    public void deleteService(String id) {
        serviceRepository.deleteById(id);
    }
}
