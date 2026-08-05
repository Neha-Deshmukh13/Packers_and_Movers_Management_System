# Packers & Movers Management System - Monolithic Spring Boot Backend

Simple, clean, and complete **Spring Boot 3.2** monolithic backend designed to connect seamlessly with the React frontend.

---

## Features Built

1. **Authentication & Authorization**:
   - JWT (JSON Web Token) based authentication with role-based access (`CUSTOMER`, `PROVIDER`, `ADMIN`).
   - Supports both password login/registration and Demo OTP authentication.
   - BCrypt password hashing.

2. **Core Packers & Movers Domain Modules**:
   - **User Management**: Customer, Provider, and Admin accounts.
   - **Categories**: Shifting & relocation service categories.
   - **Moving Services**: Packers & movers services listed by providers.
   - **Vehicles & Fleet**: Logistics vehicles and capacity management.
   - **Bookings & Shipment Tracking**: Booking creation, status transitions, live step-by-step shipment tracking updates (`Packed`, `In Transit`, `Delivered`), and payment processing.
   - **Feedback & Disputes**: Customer reviews, rating system, and dispute handling.

3. **Database**:
   - **H2 In-Memory DB** (Enabled by default — zero setup required to run immediately).
   - **MySQL Support** (Pre-configured in `application.properties` — just uncomment MySQL properties).

4. **Automatic Seed Data**:
   - Pre-populates the database with initial users, categories, services, vehicles, and bookings on startup matching the frontend mock data.

---

## Project Structure

```
src/main/java/com/packersmovers/backend/
├── PackersMoversBackendApplication.java # Spring Boot Main Class
├── config/                              # Security & CORS Config
│   ├── SecurityConfig.java
│   ├── CorsConfig.java
│   └── JwtAuthFilter.java
├── security/                            # JWT & UserDetails
│   ├── JwtUtil.java
│   └── CustomUserDetailsService.java
├── entity/                              # JPA Data Models
│   ├── User.java
│   ├── Category.java
│   ├── MovingService.java
│   ├── Vehicle.java
│   ├── Booking.java
│   ├── TrackingStep.java
│   ├── Feedback.java
│   └── Dispute.java
├── dto/                                 # Data Transfer Objects
│   ├── AuthRequest.java
│   ├── AuthResponse.java
│   ├── RegisterRequest.java
│   ├── OtpRequest.java
│   ├── VerifyOtpRequest.java
│   ├── BookingRequest.java
│   └── ApiResponse.java
├── repository/                          # Spring Data JPA Repositories
├── service/                             # Business Logic Services
├── controller/                          # REST Controllers (/api/*)
└── init/
    └── DataInitializer.java             # Seeds Sample Data on Application Startup
```

---

## How to Run

### Option 1: IntelliJ IDEA / Eclipse / VS Code
1. Open the folder `packers-movers-backend` in your IDE.
2. Maven will automatically import dependencies listed in `pom.xml`.
3. Locate `PackersMoversBackendApplication.java` and click **Run**.

### Option 2: Maven Command Line
```bash
mvn spring-boot:run
```

- **Backend Base URL**: `http://localhost:8080`
- **H2 Web Console**: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:packersdb`, Username: `sa`, Password: *blank*)

---

## Main API Endpoints Summary

### Authentication APIs (`/api/auth`)
- `POST /api/auth/register` - Register a new user (`customer`, `provider`, or `admin`)
- `POST /api/auth/login` - Login with email & password (returns JWT Token & user info)
- `POST /api/auth/request-otp` - Request demo OTP
- `POST /api/auth/verify-otp` - Verify OTP and login/register
- `GET /api/auth/users` - Get list of registered users

### Category APIs (`/api/categories`)
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

### Service APIs (`/api/services`)
- `GET /api/services` - Get all services (supports `?providerId=` or `?categoryId=`)
- `POST /api/services` - Add a new service
- `PUT /api/services/{id}` - Update service
- `DELETE /api/services/{id}` - Delete service

### Vehicle Fleet APIs (`/api/vehicles`)
- `GET /api/vehicles` - Get vehicles (supports `?providerId=`)
- `POST /api/vehicles` - Add new vehicle
- `PUT /api/vehicles/{id}` - Update vehicle details/status
- `DELETE /api/vehicles/{id}` - Delete vehicle

### Booking & Shipment APIs (`/api/bookings`)
- `GET /api/bookings` - Get bookings (supports `?customerId=` or `?providerId=`)
- `POST /api/bookings?customerId={id}` - Create a new booking
- `PUT /api/bookings/{id}/status` - Update booking status (`Confirmed`, `Completed`, `Cancelled`)
- `PUT /api/bookings/{id}/shipment` - Update shipment status (`Packed`, `In Transit`, `Delivered`)
- `POST /api/bookings/{id}/pay` - Process payment for booking

### Feedback & Disputes APIs
- `GET /api/feedback` - Get feedback
- `POST /api/feedback?customerId={id}` - Submit review & rating
- `GET /api/disputes` - Get disputes
- `POST /api/disputes?customerId={id}` - Raise a dispute
