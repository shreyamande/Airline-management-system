const flightContainer =
document.getElementById("flightContainer");

async function loadFlights(){

    try{

        const response = await fetch(
            "http://localhost:8081/api/flights/all"
        );

        const flights = await response.json();

        displayFlights(flights);

    }catch(error){

        console.log(error);
    }
}

function displayFlights(flights){

    flightContainer.innerHTML = "";

    flights.forEach(flight => {

        flightContainer.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card shadow border-0 p-3">

                <h4 class="text-primary">
                    ${flight.airlineName}
                </h4>

                <p>
                    <strong>Flight No:</strong>
                    ${flight.flightNumber}
                </p>

                <p>
                    <strong>Route:</strong>
                    ${flight.source} → ${flight.destination}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${flight.departureDate}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${flight.departureTime}
                </p>

                <p>
                    <strong>Price:</strong>
                    ₹${flight.price}
                </p>

                <p>
                    <strong>Seats:</strong>
                    ${flight.availableSeats}
                </p>

                <button class="btn btn-dark w-100"
                        onclick="bookFlight(${flight.id})">

                    Book Now
                </button>

            </div>

        </div>

        `;
    });
}

function bookFlight(flightId){

    localStorage.setItem("flightId", flightId);

    window.location.href = "booking.html";
}

function logout(){

    localStorage.removeItem("token");

    window.location.href = "login.html";
}

loadFlights();