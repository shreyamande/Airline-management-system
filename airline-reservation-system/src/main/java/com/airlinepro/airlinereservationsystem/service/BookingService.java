package com.airlinepro.airlinereservationsystem.service;

import com.airlinepro.airlinereservationsystem.dto.BookingRequest;
import com.airlinepro.airlinereservationsystem.entity.Booking;
import com.airlinepro.airlinereservationsystem.entity.Flight;
import com.airlinepro.airlinereservationsystem.entity.Passenger;
import com.airlinepro.airlinereservationsystem.repository.BookingRepository;
import com.airlinepro.airlinereservationsystem.repository.FlightRepository;
import com.airlinepro.airlinereservationsystem.repository.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private PassengerRepository passengerRepository;

    public Booking bookTicket(BookingRequest request) {

        Flight flight = flightRepository.findById(request.getFlightId())
                .orElseThrow(() -> new RuntimeException("Flight Not Found"));

        if (flight.getAvailableSeats() < request.getNumberOfSeats()) {
            throw new RuntimeException("Not enough seats available");
        }

        Passenger passenger = Passenger.builder()
                .fullName(request.getFullName())
                .age(request.getAge())
                .gender(request.getGender())
                .passportNumber(request.getPassportNumber())
                .build();

        passengerRepository.save(passenger);

        flight.setAvailableSeats(
                flight.getAvailableSeats() - request.getNumberOfSeats()
        );

        flightRepository.save(flight);

        Booking booking = Booking.builder()
                .bookingTime(LocalDateTime.now())
                .numberOfSeats(request.getNumberOfSeats())
                .flight(flight)
                .passenger(passenger)
                .build();

        return bookingRepository.save(booking);
    }
    
    public java.util.List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }

    public String cancelBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking Not Found"));

        Flight flight = booking.getFlight();

        flight.setAvailableSeats(
                flight.getAvailableSeats() + booking.getNumberOfSeats()
        );

        flightRepository.save(flight);

        bookingRepository.delete(booking);

        return "Booking Cancelled Successfully";
    }
}
