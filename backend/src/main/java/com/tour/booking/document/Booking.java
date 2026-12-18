package com.tour.booking.document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "bookings")
public class Booking {

    @Id
    private String id;

    @Indexed(unique = true)
    private String code;

    private String tourId;
    private String tourName;
    private String shortTour;
    private String customer;
    private String phone;
    private String email;
    private String departure;
    private String endDate;
    private String createdAt;
    private String guestsLabel;
    private int adults;
    private int children;
    private long total;
    private long paid;
    private long remaining;
    private String dueDate;
    private String paymentPolicy;
    private String paymentStatus;
    private String status;
    private String txnId;
    private String method;
    private String partnerContact;
    private String partnerResult;
    private String partnerNote;
    private boolean checkedIn;
}
