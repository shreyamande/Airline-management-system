package com.airlinepro.airlinereservationsystem.service;

import com.airlinepro.airlinereservationsystem.entity.Booking;
import com.airlinepro.airlinereservationsystem.repository.BookingRepository;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;

@Service
public class PdfService {

    @Autowired
    private BookingRepository bookingRepository;

    public byte[] generateTicket(Long bookingId){

        try{

            Booking booking =
                    bookingRepository.findById(bookingId)
                            .orElseThrow();

            ByteArrayOutputStream out =
                    new ByteArrayOutputStream();

            Document document =
                    new Document(PageSize.A4,40,40,40,40);

            PdfWriter.getInstance(document,out);

            document.open();

            Font titleFont =
                    FontFactory.getFont(
                            FontFactory.HELVETICA_BOLD,
                            28,
                            BaseColor.WHITE
                    );

            Font headingFont =
                    FontFactory.getFont(
                            FontFactory.HELVETICA_BOLD,
                            18,
                            new BaseColor(15,23,42)
                    );

            Font textFont =
                    FontFactory.getFont(
                            FontFactory.HELVETICA,
                            14,
                            BaseColor.BLACK
                    );

            PdfPTable header =
                    new PdfPTable(1);

            header.setWidthPercentage(100);

            PdfPCell cell =
                    new PdfPCell(
                            new Phrase(
                                    "✈ AIRLINEPRO TICKET",
                                    titleFont
                            )
                    );

            cell.setBackgroundColor(
                    new BaseColor(15,23,42)
            );

            cell.setHorizontalAlignment(Element.ALIGN_CENTER);

            cell.setPadding(20);

            cell.setBorder(Rectangle.NO_BORDER);

            header.addCell(cell);

            document.add(header);

            document.add(new Paragraph(" "));

            PdfPTable table =
                    new PdfPTable(2);

            table.setWidthPercentage(100);

            table.setSpacingBefore(20);

            table.setSpacingAfter(20);

            addRow(table,"Passenger Name",
                    booking.getPassenger().getFullName(),
                    headingFont,textFont);

            addRow(table,"Flight Number",
                    booking.getFlight().getFlightNumber(),
                    headingFont,textFont);

            addRow(table,"Airline",
                    booking.getFlight().getAirlineName(),
                    headingFont,textFont);

            addRow(table,"Route",
                    booking.getFlight().getSource()
                            + " → "
                            + booking.getFlight().getDestination(),
                    headingFont,textFont);

            addRow(table,"Departure Date",
                    booking.getFlight().getDepartureDate().toString(),
                    headingFont,textFont);

            addRow(table,"Departure Time",
                    booking.getFlight().getDepartureTime().toString(),
                    headingFont,textFont);

            addRow(table,"Seats Booked",
                    String.valueOf(
                            booking.getNumberOfSeats()
                    ),
                    headingFont,textFont);

            addRow(table,"Booking Status",
                    "CONFIRMED ✅",
                    headingFont,textFont);

            document.add(table);

            Paragraph thankYou =
                    new Paragraph(
                            "Thank You For Choosing AirlinePro ✈",
                            headingFont
                    );

            thankYou.setAlignment(Element.ALIGN_CENTER);

            document.add(thankYou);

            document.close();

            return out.toByteArray();

        }catch(Exception e){

            throw new RuntimeException(e);
        }
    }

    private void addRow(

            PdfPTable table,

            String key,

            String value,

            Font headingFont,

            Font textFont
    ){

        PdfPCell keyCell =
                new PdfPCell(
                        new Phrase(key,headingFont)
                );

        keyCell.setPadding(12);

        PdfPCell valueCell =
                new PdfPCell(
                        new Phrase(value,textFont)
                );

        valueCell.setPadding(12);

        table.addCell(keyCell);

        table.addCell(valueCell);
    }
}