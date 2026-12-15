package com.kisanmind.userservice.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;

@Component
public class JwtUtil {

    @Value("${JWT_SECRET:}")
    private String jwtSecret;

    private static final long EXPIRATION_TIME_MS = 86400000L;

    private String getSecret() {
        String secret = jwtSecret;
        if (secret == null || secret.isBlank()) {
            secret = System.getenv("JWT_SECRET");
        }
        if (secret == null || secret.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "JWT_SECRET environment variable is missing on server");
        }
        return secret;
    }

    public String generateToken(String mobile, String userId) {
        try {
            long now = System.currentTimeMillis();
            long exp = now + EXPIRATION_TIME_MS;
            String secret = getSecret();

            String header = "{\"alg\":\"HS256\",\"typ\":\"JWT\"}";
            String payload = String.format("{\"sub\":\"%s\",\"userId\":\"%s\",\"iat\":%d,\"exp\":%d}", mobile, userId, now / 1000, exp / 1000);

            String base64Header = base64UrlEncode(header.getBytes(StandardCharsets.UTF_8));
            String base64Payload = base64UrlEncode(payload.getBytes(StandardCharsets.UTF_8));

            String dataToSign = base64Header + "." + base64Payload;
            String signature = sign(dataToSign, secret);

            return dataToSign + "." + signature;
        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            throw new RuntimeException("Error generating JWT token", e);
        }
    }

    public String extractAndValidateToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing or malformed Authorization header. Required format: Bearer <token>");
        }

        String token = authHeader.substring(7).trim();
        String[] parts = token.split("\\.");
        if (parts.length != 3) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid JWT token structure");
        }

        try {
            String secret = getSecret();
            String dataToSign = parts[0] + "." + parts[1];
            String expectedSignature = sign(dataToSign, secret);

            if (!MessageDigest.isEqual(parts[2].getBytes(StandardCharsets.UTF_8), expectedSignature.getBytes(StandardCharsets.UTF_8))) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid JWT signature");
            }

            String payloadJson = new String(base64UrlDecode(parts[1]), StandardCharsets.UTF_8);

            long exp = extractLongField(payloadJson, "exp");
            if (exp > 0 && (System.currentTimeMillis() / 1000) > exp) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "JWT token has expired");
            }

            String mobile = extractStringField(payloadJson, "sub");
            if (mobile == null || mobile.isBlank()) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid JWT token subject");
            }

            return mobile;
        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Failed to validate JWT token");
        }
    }

    private String sign(String data, String secret) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        SecretKeySpec keySpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        mac.init(keySpec);
        byte[] rawHmac = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
        return base64UrlEncode(rawHmac);
    }

    private String base64UrlEncode(byte[] bytes) {
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private byte[] base64UrlDecode(String str) {
        return Base64.getUrlDecoder().decode(str);
    }

    private String extractStringField(String json, String field) {
        String key = "\"" + field + "\":\"";
        int idx = json.indexOf(key);
        if (idx == -1) return null;
        int start = idx + key.length();
        int end = json.indexOf("\"", start);
        if (end == -1) return null;
        return json.substring(start, end);
    }

    private long extractLongField(String json, String field) {
        String key = "\"" + field + "\":";
        int idx = json.indexOf(key);
        if (idx == -1) return 0L;
        int start = idx + key.length();
        int end = start;
        while (end < json.length() && (Character.isDigit(json.charAt(end)) || json.charAt(end) == '-')) {
            end++;
        }
        try {
            return Long.parseLong(json.substring(start, end));
        } catch (Exception e) {
            return 0L;
        }
    }
}
