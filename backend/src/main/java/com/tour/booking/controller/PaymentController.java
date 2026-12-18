package com.tour.booking.controller;

import com.tour.booking.document.Payment;
import com.tour.booking.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentRepository paymentRepository;

    @GetMapping
    public List<Payment> list(@RequestParam(required = false) String booking) {
        if (booking != null && !booking.isBlank()) {
            return paymentRepository.findByBooking(booking);
        }
        return paymentRepository.findAll();
    }

    @PostMapping
    public Payment create(@RequestBody Payment payment) {
        if (payment.getId() == null || payment.getId().isBlank()) {
            payment.setId(payment.getTxn());
        }
        return paymentRepository.save(payment);
    }
}
