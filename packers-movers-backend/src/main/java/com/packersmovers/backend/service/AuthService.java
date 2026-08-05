package com.packersmovers.backend.service;

import com.packersmovers.backend.dto.*;
import com.packersmovers.backend.entity.User;
import com.packersmovers.backend.repository.UserRepository;
import com.packersmovers.backend.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    // Temporary storage for demo OTPs
    private final Map<String, OtpData> pendingOtps = new ConcurrentHashMap<>();

    private static class OtpData {
        String email;
        String code;
        String role;
        String name;

        OtpData(String email, String code, String role, String name) {
            this.email = email;
            this.code = code;
            this.role = role;
            this.name = name;
        }
    }

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return new AuthResponse(null, null, "User with this email already exists.");
        }

        String prefix = "customer".equalsIgnoreCase(request.getRole()) ? "cust" :
                        "provider".equalsIgnoreCase(request.getRole()) ? "prov" : "admin";
        String userId = prefix + "-" + (1000 + new Random().nextInt(9000));

        User user = new User(
                userId,
                request.getName(),
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                request.getPhone() != null ? request.getPhone() : "",
                request.getRole() != null ? request.getRole() : "customer",
                "Active",
                0.0,
                LocalDate.now().toString()
        );

        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole(), user.getId());
        user.setPassword(null); // Clear password before returning
        return new AuthResponse(token, user, "Registration successful!");
    }

    public AuthResponse login(AuthRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (userOpt.isEmpty()) {
            return new AuthResponse(null, null, "Invalid email or password.");
        }

        User user = userOpt.get();
        if (user.getPassword() != null && !passwordEncoder.matches(request.getPassword(), user.getPassword()) 
            && !request.getPassword().equals(user.getPassword())) { // fallback for initial seeded plain text passwords if any
            return new AuthResponse(null, null, "Invalid email or password.");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole(), user.getId());
        user.setPassword(null);
        return new AuthResponse(token, user, "Login successful!");
    }

    public ApiResponse<String> requestOtp(OtpRequest request) {
        String code = String.valueOf(1000 + new Random().nextInt(9000));
        String userName = (request.getName() != null && !request.getName().isBlank())
                ? request.getName()
                : request.getEmail().split("@")[0];

        pendingOtps.put(request.getEmail().toLowerCase(), new OtpData(request.getEmail(), code, request.getRole(), userName));
        return ApiResponse.ok("OTP sent to " + request.getEmail() + ". Demo OTP code: " + code, code);
    }

    public AuthResponse verifyOtp(VerifyOtpRequest request) {
        OtpData otpData = pendingOtps.get(request.getEmail().toLowerCase());
        if (otpData == null) {
            return new AuthResponse(null, null, "No OTP requested for this email.");
        }

        if (!otpData.code.equals(request.getCode())) {
            return new AuthResponse(null, null, "Incorrect OTP code. Please try again.");
        }

        Optional<User> existingUser = userRepository.findByEmail(request.getEmail());
        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
        } else {
            String prefix = "provider".equalsIgnoreCase(otpData.role) ? "prov" : "cust";
            String userId = prefix + "-" + (1000 + new Random().nextInt(9000));
            user = new User(
                    userId,
                    otpData.name,
                    otpData.email,
                    passwordEncoder.encode("123456"), // Default password for OTP login
                    "",
                    otpData.role != null ? otpData.role : "customer",
                    "Active",
                    0.0,
                    LocalDate.now().toString()
            );
            userRepository.save(user);
        }

        pendingOtps.remove(request.getEmail().toLowerCase());
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole(), user.getId());
        user.setPassword(null);
        return new AuthResponse(token, user, "OTP Verified successfully!");
    }

    public List<User> getAllUsers() {
        List<User> list = userRepository.findAll();
        list.forEach(u -> u.setPassword(null));
        return list;
    }
}
