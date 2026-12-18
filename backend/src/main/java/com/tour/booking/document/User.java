package com.tour.booking.document;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    @Id
    private String id;
    private String initials;
    private String name;

    @Indexed(unique = true)
    private String email;

    private String phone;
    private String birthday;
    private String address;

    @JsonIgnore
    private String passwordHash;

    private String role;
    private int orders;
    private String joined;
    private String status;
    private List<String> favorites;
}
