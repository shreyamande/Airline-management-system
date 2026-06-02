const recentBookingsTable =
document.getElementById(
    "recentBookingsTable"
);

const token =
localStorage.getItem("token");

if(!token){

    window.location.href =
        "login.html";
}

const payload =
JSON.parse(
    atob(token.split('.')[1])
);

if(payload.role !== "ADMIN"){

    alert("Access Denied");

    window.location.href =
        "flights.html";
}

const totalFlights =
document.getElementById("totalFlights");

const totalBookings =
document.getElementById("totalBookings");

const totalUsers =
document.getElementById("totalUsers");

const totalRevenue =
document.getElementById("totalRevenue");

async function loadDashboardStats(){

    try{

        // FLIGHTS

        const flightResponse =
        await fetch(
            "http://localhost:8081/api/flights/all"
        );

        const flights =
        await flightResponse.json();

        totalFlights.innerText =
        flights.length;

        // BOOKINGS

        const bookingResponse =
        await fetch(
            "http://localhost:8081/api/bookings/all"
        );

        const bookings =
        await bookingResponse.json();

        totalBookings.innerText =
        bookings.length;

        // REVENUE

        let revenue = 0;

        bookings.forEach(booking => {

            revenue +=
            booking.flight.price
            *
            booking.numberOfSeats;
        });

        totalRevenue.innerText =
        "₹" + revenue;

        // DUMMY USERS

        totalUsers.innerText = 25;

    }catch(error){

        console.log(error);
    }
}

function logout(){

    localStorage.removeItem("token");

    localStorage.removeItem("userEmail");

    window.location.href =
        "login.html";
}

loadDashboardStats();
async function loadRecentBookings(){

    try{

        const response =
        await fetch(
            "http://localhost:8081/api/bookings/all"
        );

        const bookings =
        await response.json();

        recentBookingsTable.innerHTML = "";

        bookings.slice(0,5).forEach(booking => {

            recentBookingsTable.innerHTML += `

            <tr>

                <td>
                    ${booking.passenger.fullName}
                </td>

                <td>
                    ${booking.flight.flightNumber}
                </td>

                <td>
                    ${booking.flight.source}
                    →
                    ${booking.flight.destination}
                </td>

                <td>
                    ${booking.numberOfSeats}
                </td>

                <td>

                    <span class="badge bg-success">

                        Confirmed

                    </span>

                </td>

                <td>

                    ₹${booking.flight.price}

                </td>

            </tr>

            `;
        });

    }catch(error){

        console.log(error);
    }
}
loadRecentBookings();