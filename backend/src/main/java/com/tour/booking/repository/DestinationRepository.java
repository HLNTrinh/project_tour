package com.tour.booking.repository;

import com.tour.booking.document.Destination;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface DestinationRepository extends MongoRepository<Destination, String> {
    List<Destination> findByRegion(String region);
}
