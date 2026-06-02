const manageFlightsContainer =
document.getElementById(
    "manageFlightsContainer"
);

const searchInput =
document.getElementById(
    "searchInput"
);

let allFlights = [];

async function loadFlights(){

    try{

        const response =
        await fetch(
            "http://localhost:8081/api/flights/all"
        );

        const flights =
        await response.json();

        allFlights = flights;

        displayFlights(flights);

    }catch(error){

        console.log(error);
    }
}

function displayFlights(flights){

    manageFlightsContainer.innerHTML = "";

    flights.forEach(flight => {

        let statusBadge = "";

        if(flight.availableSeats > 50){

            statusBadge =
            `<span class="badge bg-success">
                Available
            </span>`;

        }else if(flight.availableSeats > 10){

            statusBadge =
            `<span class="badge bg-warning text-dark">
                Few Seats
            </span>`;

        }else{

            statusBadge =
            `<span class="badge bg-danger">
                Full
            </span>`;
        }

        manageFlightsContainer.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card flight-manage-card p-3">

                <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop"
                     class="img-fluid rounded mb-3">

                <div class="d-flex
                            justify-content-between
                            align-items-center">

                    <h4>
                        ${flight.airlineName}
                    </h4>

                    ${statusBadge}

                </div>

                <p class="mt-2">

                    <strong>
                        Flight:
                    </strong>

                    ${flight.flightNumber}

                </p>

                <p>

                    ${flight.source}
                    →
                    ${flight.destination}

                </p>

                <p>

                    <strong>Date:</strong>

                    ${flight.departureDate}

                </p>

                <p>

                    <strong>Price:</strong>

                    ₹${flight.price}

                </p>

                <p>

                    <strong>Seats:</strong>

                    ${flight.availableSeats}

                </p>

                <div class="d-flex gap-2">

				<button class="btn btn-primary w-50"
				        onclick="openUpdateModal(
				            ${flight.id},
				            '${flight.airlineName}',
				            ${flight.price},
				            ${flight.availableSeats}
				        )">

				    Update
				</button>

                    <button class="btn btn-danger w-50"
                            onclick="deleteFlight(${flight.id})">

                        Delete
                    </button>

                </div>

            </div>

        </div>
        `;
    });
}

async function deleteFlight(id){

    try{

        await fetch(
            `http://localhost:8081/api/flights/delete/${id}`,
            {
                method:"DELETE"
            }
        );

        alert("Flight Deleted");

        loadFlights();

    }catch(error){

        console.log(error);
    }
}

searchInput.addEventListener(
    "keyup",
    function(){

        const value =
        this.value.toLowerCase();

        const filteredFlights =
        allFlights.filter(flight =>

            flight.airlineName
            .toLowerCase()
            .includes(value)
        );

        displayFlights(filteredFlights);
    }
);

loadFlights();
function openUpdateModal(
    id,
    airline,
    price,
    seats
){

    document.getElementById(
        "updateFlightId"
    ).value = id;

    document.getElementById(
        "updateAirline"
    ).value = airline;

    document.getElementById(
        "updatePrice"
    ).value = price;

    document.getElementById(
        "updateSeats"
    ).value = seats;

    const modal =
    new bootstrap.Modal(
        document.getElementById(
            "updateModal"
        )
    );

    modal.show();
}

async function saveFlightUpdate(){

    const id =
    document.getElementById(
        "updateFlightId"
    ).value;

    const updatedFlight = {

        airlineName:
        document.getElementById(
            "updateAirline"
        ).value,

        price:
        document.getElementById(
            "updatePrice"
        ).value,

        availableSeats:
        document.getElementById(
            "updateSeats"
        ).value
    };

    try{

        await fetch(
            `http://localhost:8081/api/flights/update/${id}`,
            {
                method:"PUT",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:JSON.stringify(
                    updatedFlight
                )
            }
        );

        alert("Flight Updated");

        loadFlights();

        bootstrap.Modal
        .getInstance(
            document.getElementById(
                "updateModal"
            )
        )
        .hide();

    }catch(error){

        console.log(error);
    }
}