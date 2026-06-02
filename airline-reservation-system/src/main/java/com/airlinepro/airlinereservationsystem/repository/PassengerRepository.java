package com.airlinepro.airlinereservationsystem.repository;

import com.airlinepro.airlinereservationsystem.entity.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {
}
