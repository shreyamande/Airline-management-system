package com.airlinepro.airlinereservationsystem.repository;

import com.airlinepro.airlinereservationsystem.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    List<Flight> findBySourceAndDestinationAndDepartureDate(
            String source,
            String destination,
            LocalDate departureDate
    );
}