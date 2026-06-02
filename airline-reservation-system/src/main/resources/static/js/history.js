const bookingContainer =
document.getElementById("bookingContainer");

async function loadBookings(){

    try{

        const response = await fetch(
            "http://localhost:8081/api/bookings/all"
        );

        const bookings = await response.json();

        displayBookings(bookings);

    }catch(error){

        console.log(error);
    }
}

function displayBookings(bookings){

    bookingContainer.innerHTML = "";

    bookings.forEach(booking => {

        bookingContainer.innerHTML += `

        <div class="col-md-6 mb-4">

            <div class="card shadow border-0 p-4">

                <h4 class="text-primary">
                    ${booking.flight.airlineName}
                </h4>

                <p>
                    <strong>Flight:</strong>
                    ${booking.flight.flightNumber}
                </p>

                <p>
                    <strong>Route:</strong>
                    ${booking.flight.source}
                    →
                    ${booking.flight.destination}
                </p>

                <p>
                    <strong>Passenger:</strong>
                    ${booking.passenger.fullName}
                </p>

                <p>
                    <strong>Seats:</strong>
                    ${booking.numberOfSeats}
                </p>

                <p>
                    <strong>Booking Time:</strong>
                    ${booking.bookingTime}
                </p>

                <div class="d-flex gap-2">

                    <button class="btn btn-primary w-50"
                            onclick="downloadTicket(${booking.id})">

                        Download Ticket
                    </button>

                    <button class="btn btn-danger w-50"
                            onclick="cancelBooking(${booking.id})">

                        Cancel
                    </button>

                </div>

            </div>

        </div>

        `;
    });
}

function downloadTicket(bookingId){

    window.open(
        `http://localhost:8081/api/bookings/ticket/${bookingId}`,
        "_blank"
    );
}

async function cancelBooking(bookingId){

    try{

        await fetch(
            `http://localhost:8081/api/bookings/cancel/${bookingId}`,
            {
                method: "DELETE"
            }
        );

        alert("Booking Cancelled");

        loadBookings();

    }catch(error){

        console.log(error);
    }
}

loadBookings();