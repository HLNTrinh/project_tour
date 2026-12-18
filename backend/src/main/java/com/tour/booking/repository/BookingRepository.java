package com.tour.booking.repository;

import com.tour.booking.document.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends MongoRepository<Booking, String> {
    Optional<Booking> findByCode(String code);
    List<Booking> findByEmail(String email);
}
