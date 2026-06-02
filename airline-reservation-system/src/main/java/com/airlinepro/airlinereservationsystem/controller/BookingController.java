package com.airlinepro.airlinereservationsystem.controller;


import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import com.airlinepro.airlinereservationsystem.dto.BookingRequest;
import com.airlinepro.airlinereservationsystem.entity.Booking;
import com.airlinepro.airlinereservationsystem.service.BookingService;
import com.airlinepro.airlinereservationsystem.service.PdfService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;
    
    @Autowired
    private PdfService pdfService;

    @GetMapping("/ticket/{bookingId}")
    public ResponseEntity<byte[]> downloadTicket(
            @PathVariable Long bookingId
    ){

        byte[] pdf =
                pdfService.generateTicket(bookingId);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=ticket.pdf"
                )
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    @PostMapping("/book")
    public Booking bookTicket(@RequestBody BookingRequest request) {

        return bookingService.bookTicket(request);
    }
    
    @GetMapping("/all")
    public java.util.List<Booking> getAllBookings() {

        return bookingService.getAllBookings();
    }

    @DeleteMapping("/cancel/{bookingId}")
    public String cancelBooking(@PathVariable Long bookingId) {

        return bookingService.cancelBooking(bookingId);
    }
}