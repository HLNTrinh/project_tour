package com.tour.booking.security;

import com.tour.booking.document.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class JwtService {

    private static final String HEADER_B64 = Base64.getUrlEncoder().withoutPadding()
            .encodeToString("{\"alg\":\"HS256\",\"typ\":\"JWT\"}".getBytes(StandardCharsets.UTF_8));

    @Value("${app.jwt.secret:viettrip-dev-jwt-secret-key-at-least-32-chars-2026}")
    private String secret;

    @Value("${app.jwt.expiration:86400000}")
    private long expirationMs;

    public String generateToken(User user) {
        long now = System.currentTimeMillis();
        long exp = now + expirationMs;
        String payloadJson = String.format(
                "{\"sub\":\"%s\",\"role\":\"%s\",\"name\":\"%s\",\"iat\":%d,\"exp\":%d}",
                escape(user.getEmail()),
                escape(user.getRole() != null ? user.getRole() : "Khách hàng"),
                escape(user.getName() != null ? user.getName() : ""),
                now / 1000,
                exp / 1000
        );
        String payloadB64 = Base64.getUrlEncoder().withoutPadding()
                .encodeToString(payloadJson.getBytes(StandardCharsets.UTF_8));
        String signingInput = HEADER_B64 + "." + payloadB64;
        String sig = sign(signingInput);
        return signingInput + "." + sig;
    }

    public boolean isTokenValid(String token) {
        try {
            String[] parts = token.split("\\.");
            if (parts.length != 3) return false;
            String expected = sign(parts[0] + "." + parts[1]);
            if (!MessageDigest.isEqual(expected.getBytes(StandardCharsets.UTF_8), parts[2].getBytes(StandardCharsets.UTF_8))) {
                return false;
            }
            String payload = decodePayload(parts[1]);
            long exp = extractLong(payload, "exp");
            return exp * 1000L > System.currentTimeMillis();
        } catch (Exception e) {
            return false;
        }
    }

    public String extractEmail(String token) {
        String[] parts = token.split("\\.");
        if (parts.length < 2) return null;
        return extractString(decodePayload(parts[1]), "sub");
    }

    public String extractRole(String token) {
        String[] parts = token.split("\\.");
        if (parts.length < 2) return "Khách hàng";
        String role = extractString(decodePayload(parts[1]), "role");
        return role != null ? role : "Khách hàng";
    }

    private String decodePayload(String payloadB64) {
        return new String(Base64.getUrlDecoder().decode(payloadB64), StandardCharsets.UTF_8);
    }

    private String sign(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            byte[] keyBytes = secret.getBytes(StandardCharsets.UTF_8);
            mac.init(new SecretKeySpec(keyBytes, "HmacSHA256"));
            byte[] raw = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(raw);
        } catch (Exception e) {
            throw new IllegalStateException("Cannot sign JWT", e);
        }
    }

    private String escape(String s) {
        return s == null ? "" : s.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    private String extractString(String json, String key) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]*)\"").matcher(json);
        return m.find() ? m.group(1) : null;
    }

    private long extractLong(String json, String key) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*(\\d+)").matcher(json);
        return m.find() ? Long.parseLong(m.group(1)) : 0L;
    }
}
