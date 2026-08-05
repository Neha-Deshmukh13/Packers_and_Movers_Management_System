package com.packersmovers.backend.controller;

import com.packersmovers.backend.dto.BookingRequest;
import com.packersmovers.backend.entity.Booking;
import com.packersmovers.backend.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public ResponseEntity<List<Booking>> getBookings(
            @RequestParam(required = false) String customerId,
            @RequestParam(required = false) String providerId) {

        if (customerId != null && !customerId.isBlank()) {
            return ResponseEntity.ok(bookingService.getBookingsByCustomer(customerId));
        }
        if (providerId != null && !providerId.isBlank()) {
            return ResponseEntity.ok(bookingService.getBookingsByProvider(providerId));
        }
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable String id) {
        return bookingService.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Booking> createBooking(
            @RequestParam String customerId,
            @RequestBody BookingRequest request) {
        return ResponseEntity.ok(bookingService.createBooking(customerId, request));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        String status = body.get("status");
        String cancelReason = body.get("cancelReason");
        return ResponseEntity.ok(bookingService.updateStatus(id, status, cancelReason));
    }

    @PutMapping("/{id}/shipment")
    public ResponseEntity<Booking> updateShipmentStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        String stepLabel = body.get("stepLabel");
        return ResponseEntity.ok(bookingService.updateShipmentStatus(id, stepLabel));
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<Booking> processPayment(
            @PathVariable String id,
            @RequestBody(required = false) Map<String, String> body) {
        String method = body != null ? body.get("method") : "Razorpay";
        return ResponseEntity.ok(bookingService.processPayment(id, method));
    }
}
