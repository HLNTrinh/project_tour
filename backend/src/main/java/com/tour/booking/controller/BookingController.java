package com.tour.booking.controller;

import com.tour.booking.document.Booking;
import com.tour.booking.document.Payment;
import com.tour.booking.repository.BookingRepository;
import com.tour.booking.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.concurrent.ThreadLocalRandom;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    @GetMapping
    public List<Booking> list(@RequestParam(required = false) String email) {
        if (email != null && !email.isBlank()) {
            return bookingRepository.findByEmail(email);
        }
        return bookingRepository.findAll();
    }

    @GetMapping("/{code}")
    public Booking getByCode(@PathVariable String code) {
        return bookingRepository.findByCode(code)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy đơn đặt tour " + code));
    }

    @PostMapping
    public Booking create(@RequestBody Booking booking) {
        String code = booking.getCode() != null && !booking.getCode().isBlank()
                ? booking.getCode()
                : "BK-2026-" + ThreadLocalRandom.current().nextInt(850, 999);
        String txn = booking.getTxnId() != null && !booking.getTxnId().isBlank()
                ? booking.getTxnId()
                : "TXN-" + ThreadLocalRandom.current().nextInt(10000000, 99999999);

        booking.setId(code);
        booking.setCode(code);
        booking.setTxnId(txn);
        if (booking.getCreatedAt() == null || booking.getCreatedAt().isBlank()) {
            booking.setCreatedAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy – HH:mm")));
        }
        if (booking.getStatus() == null || booking.getStatus().isBlank()) {
            booking.setStatus("Chờ xác nhận");
        }

        Booking saved = bookingRepository.save(booking);

        Payment payment = Payment.builder()
                .id(txn)
                .txn(txn)
                .booking(code)
                .customer(saved.getCustomer())
                .method(saved.getMethod() != null ? saved.getMethod() : "VietQR")
                .type(saved.getRemaining() > 0 ? "Thanh toán đặt cọc" : "Thanh toán toàn bộ")
                .amount(saved.getPaid())
                .time(LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm")))
                .status("Thành công")
                .build();
        paymentRepository.save(payment);

        return saved;
    }

    @PatchMapping("/{code}")
    public Booking patch(@PathVariable String code, @RequestBody Map<String, Object> updates) {
        Booking b = bookingRepository.findByCode(code)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy đơn " + code));

        if (updates.containsKey("status")) b.setStatus(String.valueOf(updates.get("status")));
        if (updates.containsKey("partnerContact")) b.setPartnerContact(String.valueOf(updates.get("partnerContact")));
        if (updates.containsKey("partnerResult")) b.setPartnerResult(String.valueOf(updates.get("partnerResult")));
        if (updates.containsKey("partnerNote")) b.setPartnerNote(String.valueOf(updates.get("partnerNote")));
        if (updates.containsKey("checkedIn")) b.setCheckedIn(Boolean.parseBoolean(String.valueOf(updates.get("checkedIn"))));

        return bookingRepository.save(b);
    }

    @PostMapping("/{code}/pay-remaining")
    public Booking payRemaining(@PathVariable String code, @RequestBody(required = false) Map<String, String> body) {
        Booking b = bookingRepository.findByCode(code)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy đơn " + code));

        long amount = b.getRemaining() > 0 ? b.getRemaining() : b.getPaid();
        String txn = "TXN-" + ThreadLocalRandom.current().nextInt(10000000, 99999999);
        String method = body != null && body.get("method") != null ? body.get("method") : "Chuyển khoản VietQR";

        b.setPaid(b.getTotal());
        b.setRemaining(0);
        b.setPaymentStatus("Đã thanh toán đủ");
        b.setDueDate("—");
        b.setMethod(method);
        b.setTxnId(txn);
        Booking saved = bookingRepository.save(b);

        paymentRepository.save(Payment.builder()
                .id(txn)
                .txn(txn)
                .booking(code)
                .customer(b.getCustomer())
                .method(method)
                .type("Thanh toán phần còn lại")
                .amount(amount)
                .time(LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm")))
                .status("Thành công")
                .build());

        return saved;
    }
}
