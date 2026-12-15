package com.kisanmind.userservice.service;

import com.kisanmind.userservice.dto.*;
import com.kisanmind.userservice.model.User;
import com.kisanmind.userservice.repository.UserRepository;
import com.kisanmind.userservice.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final OtpService otpService;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository, OtpService otpService, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.otpService = otpService;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse sendOtp(SendOtpRequest request) {
        String cleanMob = otpService.cleanMobile(request.getMobile());
        if (cleanMob.length() < 10) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a valid 10-digit mobile number");
        }
        String otp = otpService.generateAndSaveOtp(cleanMob, request.getPurpose());
        String msg = otpService.isDemoMode() ? "Demo OTP mode enabled. Use the configured demo verification code." : "SMS delivery is not configured.";
        AuthResponse response = new AuthResponse("SUCCESS", msg);
        response.setMobile(cleanMob);
        return response;
    }

    public AuthResponse verifyOtp(VerifyOtpRequest request) {
        String cleanMob = otpService.cleanMobile(request.getMobile());
        if (!otpService.verifyOtp(cleanMob, request.getOtp())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid or expired OTP code");
        }
        return new AuthResponse("SUCCESS", "Mobile number verified successfully");
    }

    public AuthResponse register(RegisterRequest request) {
        String cleanMob = otpService.cleanMobile(request.getMobile());
        if (cleanMob.length() < 10) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid mobile number format");
        }

        String id = "u-" + UUID.randomUUID().toString().substring(0, 8);
        String hashedPwd = encoder.encode(request.getPassword());

        User user = new User(
            id,
            request.getName().trim(),
            cleanMob,
            hashedPwd,
            request.getAcres(),
            request.getLocation(),
            request.getSoilType(),
            request.getWaterAvailability(),
            request.getLanguage() != null ? request.getLanguage() : "English",
            System.currentTimeMillis()
        );

        userRepository.save(user);
        User safeUser = sanitizeUser(user);
        String token = jwtUtil.generateToken(cleanMob, id);
        return new AuthResponse("SUCCESS", "Welcome to KisanMind, " + user.getName() + "!", safeUser, token);
    }

    public AuthResponse login(LoginRequest request) {
        String cleanMob = otpService.cleanMobile(request.getMobile());
        User user = userRepository.findByMobile(cleanMob)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mobile number not registered. Please create an account"));

        if (request.getPassword() != null) {
            if (!encoder.matches(request.getPassword(), user.getPassword())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Incorrect password entered");
            }
        } else if (request.getOtp() != null && !request.getOtp().isBlank()) {
            if (!otpService.verifyOtp(cleanMob, request.getOtp())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid or expired OTP");
            }
            otpService.clearOtp(cleanMob);
        } else {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password or OTP required for login");
        }

        User safeUser = sanitizeUser(user);
        String token = jwtUtil.generateToken(cleanMob, user.getId());
        return new AuthResponse("SUCCESS", "Welcome back, " + user.getName() + "!", safeUser, token);
    }

    public AuthResponse resetPassword(ResetPasswordRequest request) {
        String cleanMob = otpService.cleanMobile(request.getMobile());
        User user = userRepository.findByMobile(cleanMob)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mobile number not registered"));

        if (!otpService.verifyOtp(cleanMob, request.getOtp())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid or expired OTP verification code");
        }

        if (request.getNewPassword() == null || request.getNewPassword().length() < 4) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password must be at least 4 characters");
        }

        user.setPassword(encoder.encode(request.getNewPassword()));
        userRepository.save(user);
        otpService.clearOtp(cleanMob);

        return new AuthResponse("SUCCESS", "Password updated successfully. Please log in with your new password");
    }

    public User getProfile(String mobile) {
        String cleanMob = otpService.cleanMobile(mobile);
        User user = userRepository.findByMobile(cleanMob)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User profile not found"));
        return sanitizeUser(user);
    }

    public AuthResponse updateProfile(UpdateProfileRequest request) {
        String cleanMob = otpService.cleanMobile(request.getMobile());
        User user = userRepository.findByMobile(cleanMob)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (request.getName() != null && !request.getName().isBlank()) {
            user.setName(request.getName().trim());
        }
        if (request.getAcres() != null) {
            user.setAcres(request.getAcres());
        }
        if (request.getLocation() != null && !request.getLocation().isBlank()) {
            user.setLocation(request.getLocation());
        }
        if (request.getSoilType() != null && !request.getSoilType().isBlank()) {
            user.setSoilType(request.getSoilType());
        }
        if (request.getWaterAvailability() != null && !request.getWaterAvailability().isBlank()) {
            user.setWaterAvailability(request.getWaterAvailability());
        }
        if (request.getLanguage() != null && !request.getLanguage().isBlank()) {
            user.setLanguage(request.getLanguage());
        }
        if (request.getPassword() != null && request.getPassword().length() >= 4) {
            user.setPassword(encoder.encode(request.getPassword()));
        }

        userRepository.save(user);
        User safeUser = sanitizeUser(user);
        String token = jwtUtil.generateToken(cleanMob, user.getId());
        return new AuthResponse("SUCCESS", "Profile and farm settings updated successfully", safeUser, token);
    }

    private User sanitizeUser(User original) {
        return new User(
            original.getId(),
            original.getName(),
            original.getMobile(),
            null,
            original.getAcres(),
            original.getLocation(),
            original.getSoilType(),
            original.getWaterAvailability(),
            original.getLanguage(),
            original.getCreatedAt()
        );
    }
}
