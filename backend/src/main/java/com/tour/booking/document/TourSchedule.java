package com.tour.booking.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "tour_schedules")
public class TourSchedule {

    @Id
    private String id;
    private String tourId;
    private String departureDate;
    private String endDate;
    private int maxSlots;
    private int bookedSlots;
    private String status;
}
