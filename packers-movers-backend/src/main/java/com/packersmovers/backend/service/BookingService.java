package com.packersmovers.backend.service;

import com.packersmovers.backend.dto.BookingRequest;
import com.packersmovers.backend.entity.Booking;
import com.packersmovers.backend.entity.MovingService;
import com.packersmovers.backend.entity.TrackingStep;
import com.packersmovers.backend.repository.BookingRepository;
import com.packersmovers.backend.repository.MovingServiceRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final MovingServiceRepository movingServiceRepository;

    public BookingService(BookingRepository bookingRepository, MovingServiceRepository movingServiceRepository) {
        this.bookingRepository = bookingRepository;
        this.movingServiceRepository = movingServiceRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByCustomer(String customerId) {
        return bookingRepository.findByCustomerId(customerId);
    }

    public List<Booking> getBookingsByProvider(String providerId) {
        return bookingRepository.findByProviderId(providerId);
    }

    public Optional<Booking> getBookingById(String id) {
        return bookingRepository.findById(id);
    }

    public Booking createBooking(String customerId, BookingRequest request) {
        MovingService service = movingServiceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service not found with id " + request.getServiceId()));

        String bookingId = "BK-" + (10000 + new Random().nextInt(89999));
        String nowStr = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm a"));

        Booking booking = new Booking(
                bookingId,
                customerId,
                service.getProviderId(),
                service.getId(),
                request.getFromAddress(),
                request.getToAddress(),
                request.getDate(),
                service.getPrice(),
                "Pending",
                "Pending",
                "Not Started"
        );

        List<TrackingStep> steps = new ArrayList<>();
        steps.add(new TrackingStep("Booking Confirmed", true, nowStr));
        steps.add(new TrackingStep("Team Assigned", false, ""));
        steps.add(new TrackingStep("Packed", false, ""));
        steps.add(new TrackingStep("In Transit", false, ""));
        steps.add(new TrackingStep("Delivered", false, ""));
        booking.setTrackingSteps(steps);

        return bookingRepository.save(booking);
    }

    public Booking updateStatus(String bookingId, String status, String cancelReason) {
        return bookingRepository.findById(bookingId).map(b -> {
            b.setStatus(status);
            if (cancelReason != null) {
                b.setCancelReason(cancelReason);
            }
            return bookingRepository.save(b);
        }).orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));
    }

    public Booking updateShipmentStatus(String bookingId, String stepLabel) {
        return bookingRepository.findById(bookingId).map(b -> {
            b.setShipmentStatus(stepLabel);
            String nowStr = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd hh:mm a"));
            for (TrackingStep step : b.getTrackingSteps()) {
                if (step.getLabel().equalsIgnoreCase(stepLabel)) {
                    step.setDone(true);
                    step.setTime(nowStr);
                }
            }
            return bookingRepository.save(b);
        }).orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));
    }

    public Booking processPayment(String bookingId, String method) {
        return bookingRepository.findById(bookingId).map(b -> {
            b.setPaymentStatus("Paid");
            b.setPaymentMethod(method != null ? method : "Razorpay");
            if ("Pending".equalsIgnoreCase(b.getStatus())) {
                b.setStatus("Confirmed");
            }
            return bookingRepository.save(b);
        }).orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));
    }
}
