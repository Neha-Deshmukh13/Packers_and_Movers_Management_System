package com.packersmovers.backend.init;

import com.packersmovers.backend.entity.*;
import com.packersmovers.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final MovingServiceRepository serviceRepository;
    private final VehicleRepository vehicleRepository;
    private final BookingRepository bookingRepository;
    private final FeedbackRepository feedbackRepository;
    private final DisputeRepository disputeRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           CategoryRepository categoryRepository,
                           MovingServiceRepository serviceRepository,
                           VehicleRepository vehicleRepository,
                           BookingRepository bookingRepository,
                           FeedbackRepository feedbackRepository,
                           DisputeRepository disputeRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.serviceRepository = serviceRepository;
        this.vehicleRepository = vehicleRepository;
        this.bookingRepository = bookingRepository;
        this.feedbackRepository = feedbackRepository;
        this.disputeRepository = disputeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            initUsers();
            initCategories();
            initServices();
            initVehicles();
            initBookings();
            initFeedback();
            initDisputes();
            System.out.println(">>> Sample seed data initialized successfully!");
        }
    }

    private void initUsers() {
        String pass = passwordEncoder.encode("123456");
        userRepository.saveAll(List.of(
            new User("cust-1", "Aditi Sharma", "aditi.sharma@example.com", pass, "+91 98765 43210", "customer", "Active", 0.0, "2025-02-14"),
            new User("cust-2", "Rohan Mehta", "rohan.mehta@example.com", pass, "+91 91234 56780", "customer", "Active", 0.0, "2025-06-02"),
            new User("prov-1", "Suresh Transport Co.", "suresh.transport@example.com", pass, "+91 90000 11122", "provider", "Active", 4.6, "2024-11-20"),
            new User("prov-2", "CityMove Logistics", "citymove.logistics@example.com", pass, "+91 90000 33344", "provider", "Active", 4.5, "2025-01-08"),
            new User("admin-1", "Platform Admin", "admin@shiftbox.app", pass, "+91 90000 00000", "admin", "Active", 0.0, "2024-09-01")
        ));
    }

    private void initCategories() {
        categoryRepository.saveAll(List.of(
            new Category("cat-1", "Local Home Shifting", "Within-city household relocation", true),
            new Category("cat-2", "Intercity Relocation", "Long-distance household moves between cities", true),
            new Category("cat-3", "Office Relocation", "Commercial and office moves", true),
            new Category("cat-4", "Vehicle Transport", "Car and bike transport carriers", true),
            new Category("cat-5", "Warehousing & Storage", "Short and long-term storage", false)
        ));
    }

    private void initServices() {
        serviceRepository.saveAll(List.of(
            new MovingService("svc-1", "prov-1", "cat-1", "2 BHK Local Shifting", "Full packing, loading, transport and unpacking for a 2 BHK home within the city.", 6500.0, 4.7, 128, "1 day"),
            new MovingService("svc-2", "prov-1", "cat-2", "Intercity Household Move", "Door-to-door relocation between cities with GPS-tracked truck and insurance cover.", 18500.0, 4.5, 76, "3-5 days"),
            new MovingService("svc-3", "prov-2", "cat-3", "Office Relocation — Small Team", "Relocation for teams up to 20 seats, including IT equipment handling.", 24000.0, 4.8, 41, "2 days"),
            new MovingService("svc-4", "prov-2", "cat-4", "Single Car Carrier Transport", "Closed carrier transport for one car, city to city.", 9200.0, 4.3, 54, "2-4 days"),
            new MovingService("svc-5", "prov-1", "cat-1", "1 BHK Express Shifting", "Same-day packing and moving for compact homes.", 3800.0, 4.6, 203, "4-6 hrs")
        ));
    }

    private void initVehicles() {
        vehicleRepository.saveAll(List.of(
            new Vehicle("veh-1", "prov-1", "Mini Truck (Tata Ace)", "750 kg", "MH12 AB 4521", "Active"),
            new Vehicle("veh-2", "prov-1", "Container Truck (17ft)", "3.5 tonnes", "MH14 CT 9081", "Active"),
            new Vehicle("veh-3", "prov-2", "Closed Car Carrier", "1 vehicle", "MH04 XY 1187", "Maintenance")
        ));
    }

    private void initBookings() {
        Booking b1 = new Booking("BK-10245", "cust-1", "prov-1", "svc-1", "Kothrud, Pune", "Baner, Pune", "2026-07-25", 6500.0, "Confirmed", "Paid", "Packed");
        b1.setTrackingSteps(List.of(
            new TrackingStep("Booking Confirmed", true, "2026-07-20 10:12 AM"),
            new TrackingStep("Team Assigned", true, "2026-07-21 09:00 AM"),
            new TrackingStep("Packed", true, "2026-07-22 08:30 AM"),
            new TrackingStep("In Transit", false, ""),
            new TrackingStep("Delivered", false, "")
        ));

        Booking b2 = new Booking("BK-10198", "cust-1", "prov-2", "svc-4", "Pune", "Ahmedabad", "2026-07-10", 9200.0, "Completed", "Paid", "Delivered");
        b2.setTrackingSteps(List.of(
            new TrackingStep("Booking Confirmed", true, "2026-07-05 11:00 AM"),
            new TrackingStep("Team Assigned", true, "2026-07-06 09:00 AM"),
            new TrackingStep("Packed", true, "2026-07-09 08:30 AM"),
            new TrackingStep("In Transit", true, "2026-07-09 06:00 PM"),
            new TrackingStep("Delivered", true, "2026-07-10 03:20 PM")
        ));

        Booking b3 = new Booking("BK-10301", "cust-2", "prov-1", "svc-2", "Nagpur", "Pune", "2026-07-28", 18500.0, "Pending", "Pending", "Not Started");
        b3.setTrackingSteps(List.of(
            new TrackingStep("Booking Confirmed", true, "2026-07-21 04:45 PM"),
            new TrackingStep("Team Assigned", false, ""),
            new TrackingStep("Packed", false, ""),
            new TrackingStep("In Transit", false, ""),
            new TrackingStep("Delivered", false, "")
        ));

        bookingRepository.saveAll(List.of(b1, b2, b3));
    }

    private void initFeedback() {
        feedbackRepository.save(new Feedback("fb-1", "BK-10198", "cust-1", 5, "Very careful with the car, delivered a day early. Great communication throughout.", "2026-07-11"));
    }

    private void initDisputes() {
        disputeRepository.save(new Dispute("DSP-501", "BK-10198", "cust-1", "prov-2", "Minor scratch on car bumper", "Found a small scratch on the rear bumper after delivery, not present at pickup.", "Under Review", "2026-07-11"));
    }
}
