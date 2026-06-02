package com.airlinepro.airlinereservationsystem.dto;

import lombok.Data;

@Data
public class BookingRequest {

    private Long flightId;

    private String fullName;

    private int age;

    private String gender;

    private String passportNumber;

    private int numberOfSeats;
}
