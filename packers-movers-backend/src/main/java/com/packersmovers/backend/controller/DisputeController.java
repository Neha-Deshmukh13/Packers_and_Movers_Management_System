package com.packersmovers.backend.controller;

import com.packersmovers.backend.entity.Dispute;
import com.packersmovers.backend.service.DisputeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/disputes")
public class DisputeController {

    private final DisputeService disputeService;

    public DisputeController(DisputeService disputeService) {
        this.disputeService = disputeService;
    }

    @GetMapping
    public ResponseEntity<List<Dispute>> getDisputes(
            @RequestParam(required = false) String customerId,
            @RequestParam(required = false) String providerId) {

        if (customerId != null && !customerId.isBlank()) {
            return ResponseEntity.ok(disputeService.getDisputesByCustomer(customerId));
        }
        if (providerId != null && !providerId.isBlank()) {
            return ResponseEntity.ok(disputeService.getDisputesByProvider(providerId));
        }
        return ResponseEntity.ok(disputeService.getAllDisputes());
    }

    @PostMapping
    public ResponseEntity<Dispute> raiseDispute(
            @RequestParam String customerId,
            @RequestBody Dispute dispute) {
        return ResponseEntity.ok(disputeService.raiseDispute(customerId, dispute));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Dispute> updateStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return ResponseEntity.ok(disputeService.updateStatus(id, status));
    }
}
