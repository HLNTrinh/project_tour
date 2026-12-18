package com.tour.booking.repository;

import com.tour.booking.document.Review;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ReviewRepository extends MongoRepository<Review, String> {
    List<Review> findByTourId(String tourId);
}
