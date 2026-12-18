package com.tour.booking.repository;

import com.tour.booking.document.Payment;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface PaymentRepository extends MongoRepository<Payment, String> {
    List<Payment> findByBooking(String booking);
}
