package com.airlinepro.airlinereservationsystem.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "flights")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Flight {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String flightNumber;

    private String airlineName;

    private String source;

    private String destination;

    private LocalDate departureDate;

    private LocalTime departureTime;

    private double price;

    private int availableSeats;
}
