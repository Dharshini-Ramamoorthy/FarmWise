package com.kisanmind.userservice.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class OtpService {
    private final Map<String, OtpRecord> otpCache = new ConcurrentHashMap<>();
    private final SecureRandom random = new SecureRandom();

    @Value("${DEMO_MODE:false}")
    private boolean demoMode;

    @Value("${DEMO_OTP:}")
    private String demoOtp;

    public String generateAndSaveOtp(String mobile, String purpose) {
        String cleanMob = cleanMobile(mobile);
        String code;
        if (demoMode) {
            if (demoOtp == null || demoOtp.isBlank()) {
                throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "DEMO_OTP environment variable must be set when DEMO_MODE=true");
            }
            code = demoOtp.trim();
        } else {
            code = String.format("%06d", random.nextInt(1000000));
        }
        long expiry = System.currentTimeMillis() + (10 * 60 * 1000);
        otpCache.put(cleanMob, new OtpRecord(code, expiry, purpose, 0));
        return code;
    }

    public boolean verifyOtp(String mobile, String inputOtp) {
        String cleanMob = cleanMobile(mobile);
        OtpRecord record = otpCache.get(cleanMob);
        if (record == null) {
            return false;
        }
        if (System.currentTimeMillis() > record.expiry()) {
            otpCache.remove(cleanMob);
            return false;
        }
        if (record.attempts() >= 5) {
            otpCache.remove(cleanMob);
            return false;
        }

        String targetOtp = record.code();
        if (demoMode) {
            if (demoOtp == null || demoOtp.isBlank()) {
                throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "DEMO_OTP environment variable must be set when DEMO_MODE=true");
            }
            targetOtp = demoOtp.trim();
        }

        boolean match = targetOtp.equals(inputOtp != null ? inputOtp.trim() : "");
        if (!match) {
            otpCache.put(cleanMob, new OtpRecord(record.code(), record.expiry(), record.purpose(), record.attempts() + 1));
        }
        return match;
    }

    public boolean isDemoMode() {
        return demoMode;
    }

    public String getDemoOtp() {
        if (demoMode && (demoOtp == null || demoOtp.isBlank())) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "DEMO_OTP environment variable must be set when DEMO_MODE=true");
        }
        return demoOtp != null ? demoOtp.trim() : "";
    }

    public void clearOtp(String mobile) {
        otpCache.remove(cleanMobile(mobile));
    }

    public String cleanMobile(String mobile) {
        if (mobile == null) return "";
        return mobile.replaceAll("\\D", "").trim();
    }

    public record OtpRecord(String code, long expiry, String purpose, int attempts) {}
}
