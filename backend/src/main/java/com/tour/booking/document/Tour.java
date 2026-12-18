package com.tour.booking.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "tours")
public class Tour {

    @Id
    private String id;
    private String scene;
    private String title;
    private String shortTitle;
    private String location;
    private String destKey;
    private String category;
    private String duration;
    private String transport;
    private String departure;
    private String endDate;
    private double rating;
    private int reviews;
    private long priceAdult;
    private long priceChild;
    private String policy;
    private String policyLabel;
    private int depositPercent;
    private int dueDays;
    private boolean featured;
    private String status;
    private String intro;
    private List<ItineraryDay> itinerary;
    private List<String> included;
    private List<String> excluded;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItineraryDay {
        private String day;
        private String title;
        private String desc;
    }
}
