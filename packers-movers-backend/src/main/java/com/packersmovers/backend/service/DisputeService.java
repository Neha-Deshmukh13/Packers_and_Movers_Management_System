package com.packersmovers.backend.service;

import com.packersmovers.backend.entity.Booking;
import com.packersmovers.backend.entity.Dispute;
import com.packersmovers.backend.repository.BookingRepository;
import com.packersmovers.backend.repository.DisputeRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class DisputeService {

    private final DisputeRepository disputeRepository;
    private final BookingRepository bookingRepository;

    public DisputeService(DisputeRepository disputeRepository, BookingRepository bookingRepository) {
        this.disputeRepository = disputeRepository;
        this.bookingRepository = bookingRepository;
    }

    public List<Dispute> getAllDisputes() {
        return disputeRepository.findAll();
    }

    public List<Dispute> getDisputesByCustomer(String customerId) {
        return disputeRepository.findByCustomerId(customerId);
    }

    public List<Dispute> getDisputesByProvider(String providerId) {
        return disputeRepository.findByProviderId(providerId);
    }

    public Dispute raiseDispute(String customerId, Dispute dispute) {
        if (dispute.getId() == null || dispute.getId().isBlank()) {
            dispute.setId("DSP-" + (500 + new Random().nextInt(499)));
        }
        dispute.setCustomerId(customerId);
        dispute.setStatus("Open");
        dispute.setDate(LocalDate.now().toString());

        if (dispute.getBookingId() != null) {
            Optional<Booking> bOpt = bookingRepository.findById(dispute.getBookingId());
            bOpt.ifPresent(b -> dispute.setProviderId(b.getProviderId()));
        }

        return disputeRepository.save(dispute);
    }

    public Dispute updateStatus(String disputeId, String status) {
        return disputeRepository.findById(disputeId).map(d -> {
            d.setStatus(status);
            return disputeRepository.save(d);
        }).orElseThrow(() -> new RuntimeException("Dispute not found with id " + disputeId));
    }
}
