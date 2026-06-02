package com.airlinepro.airlinereservationsystem.repository;

import com.airlinepro.airlinereservationsystem.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {
}
