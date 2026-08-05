package com.packersmovers.backend.controller;

import com.packersmovers.backend.entity.MovingService;
import com.packersmovers.backend.service.MovingServiceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class MovingServiceController {

    private final MovingServiceService serviceManagementService;

    public MovingServiceController(MovingServiceService serviceManagementService) {
        this.serviceManagementService = serviceManagementService;
    }

    @GetMapping
    public ResponseEntity<List<MovingService>> getAllServices(
            @RequestParam(required = false) String providerId,
            @RequestParam(required = false) String categoryId) {

        if (providerId != null && !providerId.isBlank()) {
            return ResponseEntity.ok(serviceManagementService.getServicesByProvider(providerId));
        }
        if (categoryId != null && !categoryId.isBlank()) {
            return ResponseEntity.ok(serviceManagementService.getServicesByCategory(categoryId));
        }
        return ResponseEntity.ok(serviceManagementService.getAllServices());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MovingService> getServiceById(@PathVariable String id) {
        return serviceManagementService.getServiceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<MovingService> createService(@RequestBody MovingService service) {
        return ResponseEntity.ok(serviceManagementService.createService(service));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MovingService> updateService(@PathVariable String id, @RequestBody MovingService updates) {
        return ResponseEntity.ok(serviceManagementService.updateService(id, updates));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteService(@PathVariable String id) {
        serviceManagementService.deleteService(id);
        return ResponseEntity.noContent().build();
    }
}
