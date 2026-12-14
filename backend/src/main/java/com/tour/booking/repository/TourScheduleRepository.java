package com.tour.booking.repository;

import com.tour.booking.document.TourSchedule;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TourScheduleRepository extends MongoRepository<TourSchedule, String> {
}
