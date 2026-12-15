package com.kisanmind.userservice.dto;

import com.kisanmind.userservice.model.User;

public class AuthResponse {
    private String status;
    private String message;
    private User user;
    private String otp;
    private String mobile;
    private String token;

    public AuthResponse() {}

    public AuthResponse(String status, String message) {
        this.status = status;
        this.message = message;
    }

    public AuthResponse(String status, String message, User user) {
        this.status = status;
        this.message = message;
        this.user = user;
    }

    public AuthResponse(String status, String message, User user, String token) {
        this.status = status;
        this.message = message;
        this.user = user;
        this.token = token;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}
