package com.airlinepro.airlinereservationsystem.service;

import com.airlinepro.airlinereservationsystem.entity.Flight;
import com.airlinepro.airlinereservationsystem.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class FlightService {

    @Autowired
    private FlightRepository flightRepository;

    public Flight addFlight(Flight flight) {

        return flightRepository.save(flight);
    }

    public List<Flight> getAllFlights() {

        return flightRepository.findAll();
    }

    public Flight getFlightById(Long id) {

        return flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight Not Found"));
    }

    public Flight updateFlight(Long id, Flight updatedFlight) {

        Flight flight = getFlightById(id);

        flight.setFlightNumber(updatedFlight.getFlightNumber());
        flight.setAirlineName(updatedFlight.getAirlineName());
        flight.setSource(updatedFlight.getSource());
        flight.setDestination(updatedFlight.getDestination());
        flight.setDepartureDate(updatedFlight.getDepartureDate());
        flight.setDepartureTime(updatedFlight.getDepartureTime());
        flight.setPrice(updatedFlight.getPrice());
        flight.setAvailableSeats(updatedFlight.getAvailableSeats());

        return flightRepository.save(flight);
    }

    public String deleteFlight(Long id) {

        flightRepository.deleteById(id);

        return "Flight Deleted Successfully";
    }
    
    
    public List<Flight> searchFlights(String source,
            String destination,
            LocalDate departureDate) {

return flightRepository.findBySourceAndDestinationAndDepartureDate(
source,
destination,
departureDate
);
}
}
