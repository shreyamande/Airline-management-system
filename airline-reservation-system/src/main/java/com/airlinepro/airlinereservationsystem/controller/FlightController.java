package com.airlinepro.airlinereservationsystem.controller;

import com.airlinepro.airlinereservationsystem.entity.Flight;
import com.airlinepro.airlinereservationsystem.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flights")
public class FlightController {

    @Autowired
    private FlightService flightService;

    @PostMapping("/add")
    public Flight addFlight(@RequestBody Flight flight) {

        return flightService.addFlight(flight);
    }

    @GetMapping("/all")
    public List<Flight> getAllFlights() {

        return flightService.getAllFlights();
    }

    @GetMapping("/{id}")
    public Flight getFlightById(@PathVariable Long id) {

        return flightService.getFlightById(id);
    }

    @PutMapping("/update/{id}")
    public Flight updateFlight(@PathVariable Long id,
                               @RequestBody Flight flight) {

        return flightService.updateFlight(id, flight);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteFlight(@PathVariable Long id) {

        return flightService.deleteFlight(id);
    }
    
    @GetMapping("/search")
    public List<Flight> searchFlights(
            @RequestParam String source,
            @RequestParam String destination,
            @RequestParam String departureDate
    ) {

        return flightService.searchFlights(
                source,
                destination,
                java.time.LocalDate.parse(departureDate)
        );
    }
}
