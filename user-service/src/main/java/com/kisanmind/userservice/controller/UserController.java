package com.kisanmind.userservice.controller;

import com.kisanmind.userservice.dto.AuthResponse;
import com.kisanmind.userservice.dto.UpdateProfileRequest;
import com.kisanmind.userservice.model.User;
import com.kisanmind.userservice.security.JwtUtil;
import com.kisanmind.userservice.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
public class UserController {
    private final UserService userService;
    private final JwtUtil jwtUtil;

    public UserController(UserService userService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping("/profile")
    public User getProfile(
        @RequestHeader(value = "Authorization", required = false) String authHeader,
        @RequestParam(value = "mobile", required = false) String mobile
    ) {
        String authenticatedMobile = jwtUtil.extractAndValidateToken(authHeader);
        return userService.getProfile(authenticatedMobile);
    }

    @PutMapping("/profile")
    public AuthResponse updateProfile(
        @RequestHeader(value = "Authorization", required = false) String authHeader,
        @RequestBody UpdateProfileRequest request
    ) {
        String authenticatedMobile = jwtUtil.extractAndValidateToken(authHeader);
        request.setMobile(authenticatedMobile);
        return userService.updateProfile(request);
    }
}
