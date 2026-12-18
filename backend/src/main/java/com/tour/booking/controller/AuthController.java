package com.tour.booking.controller;

import com.tour.booking.document.User;
import com.tour.booking.repository.UserRepository;
import com.tour.booking.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "").trim();
        String name = body.getOrDefault("name", "Thành viên VietTrip").trim();
        String phone = body.getOrDefault("phone", "").trim();

        if (email.isEmpty() || password.isEmpty()) {
            throw new IllegalArgumentException("Email và mật khẩu không được để trống");
        }
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email đã tồn tại trên hệ thống");
        }

        String[] parts = name.split("\\s+");
        String initials = parts.length >= 2
                ? ("" + parts[parts.length - 2].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
                : name.substring(0, Math.min(2, name.length())).toUpperCase();

        User user = User.builder()
                .id("U-" + System.currentTimeMillis())
                .initials(initials)
                .name(name)
                .email(email)
                .phone(phone)
                .birthday("")
                .address("")
                .passwordHash(passwordEncoder.encode(password))
                .role("Khách hàng")
                .orders(0)
                .joined(LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")))
                .status("Hoạt động")
                .favorites(List.of())
                .build();

        userRepository.save(user);
        String token = jwtService.generateToken(user);
        return Map.of("token", token, "user", user);
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Email hoặc mật khẩu không đúng"));

        if ("Đã khóa".equals(user.getStatus())) {
            throw new IllegalArgumentException("Tài khoản của bạn đang bị khóa");
        }
        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            throw new IllegalArgumentException("Email hoặc mật khẩu không đúng");
        }

        String token = jwtService.generateToken(user);
        return Map.of("token", token, "user", user);
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication auth) {
        if (auth == null || auth.getName() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Chưa đăng nhập"));
        }
        return userRepository.findByEmail(auth.getName())
                .<ResponseEntity<?>>map(user -> {
                    if ("Đã khóa".equals(user.getStatus())) {
                        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                                .body(Map.of("error", "Tài khoản đang bị khóa"));
                    }
                    return ResponseEntity.ok(user);
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("error", "Không tìm thấy tài khoản")));
    }
}
