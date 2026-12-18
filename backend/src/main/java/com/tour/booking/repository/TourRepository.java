package com.tour.booking.repository;

import com.tour.booking.document.Tour;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface TourRepository extends MongoRepository<Tour, String> {
    List<Tour> findByFeaturedTrue();
}
