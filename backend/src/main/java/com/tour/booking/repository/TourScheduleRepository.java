package com.tour.booking.repository;

import com.tour.booking.document.TourSchedule;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface TourScheduleRepository extends MongoRepository<TourSchedule, String> {
    List<TourSchedule> findByTourId(String tourId);
}
