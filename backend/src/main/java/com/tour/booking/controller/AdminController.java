package com.tour.booking.controller;

import com.tour.booking.document.Booking;
import com.tour.booking.repository.BookingRepository;
import com.tour.booking.repository.TourRepository;
import com.tour.booking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final TourRepository tourRepository;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "OK", "service", "tour-booking");
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        var allBookings = bookingRepository.findAll();
        long pendingCount = allBookings.stream().filter(b -> "Chờ xác nhận".equals(b.getStatus())).count();
        long totalRevenue = allBookings.stream()
                .filter(b -> !"Đã hủy".equals(b.getStatus()))
                .mapToLong(Booking::getPaid)
                .sum();

        return Map.of(
                "totalTours", tourRepository.count(),
                "totalUsers", userRepository.count(),
                "totalBookings", allBookings.size(),
                "pendingBookings", pendingCount,
                "totalRevenue", totalRevenue
        );
    }

    @GetMapping("/qr/{code}")
    public Booking lookupQr(@PathVariable String code) {
        return bookingRepository.findByCode(code)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu xác nhận " + code));
    }

    @PostMapping("/qr/{code}/checkin")
    public Booking checkinQr(@PathVariable String code) {
        Booking b = bookingRepository.findByCode(code)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy phiếu xác nhận " + code));
        b.setCheckedIn(true);
        b.setStatus("Hoàn thành");
        return bookingRepository.save(b);
    }
}
