async function loadAnalytics(){

    try{

        const response =
        await fetch(
            "http://localhost:8081/api/bookings/all"
        );

        const bookings =
        await response.json();

        // BOOKING DATA

        const airlineNames = [];
        const bookingCounts = [];
        const revenues = [];

        bookings.forEach(booking => {

            const airline =
            booking.flight.airlineName;

            const revenue =
            booking.flight.price
            *
            booking.numberOfSeats;

            if(!airlineNames.includes(airline)){

                airlineNames.push(airline);

                bookingCounts.push(1);

                revenues.push(revenue);

            }else{

                const index =
                airlineNames.indexOf(airline);

                bookingCounts[index]++;

                revenues[index] += revenue;
            }
        });

        // BOOKINGS CHART

        new Chart(

            document.getElementById(
                "bookingChart"
            ),

            {
                type:"bar",

                data:{

                    labels: airlineNames,

                    datasets:[{

                        label:"Bookings",

                        data: bookingCounts,

                        backgroundColor:[
                            "#2563eb",
                            "#38bdf8",
                            "#0f172a",
                            "#64748b"
                        ]
                    }]
                }
            }
        );

        // REVENUE CHART

        new Chart(

            document.getElementById(
                "revenueChart"
            ),

            {
                type:"line",

                data:{

                    labels: airlineNames,

                    datasets:[{

                        label:"Revenue",

                        data: revenues,

                        borderColor:"#2563eb",

                        backgroundColor:"#93c5fd",

                        fill:true
                    }]
                }
            }
        );

        // SEATS CHART

        new Chart(

            document.getElementById(
                "seatChart"
            ),

            {
                type:"pie",

                data:{

                    labels:[
                        "Booked",
                        "Available"
                    ],

                    datasets:[{

                        data:[65,35],

                        backgroundColor:[
                            "#2563eb",
                            "#38bdf8"
                        ]
                    }]
                }
            }
        );

        // USERS CHART

        new Chart(

            document.getElementById(
                "userChart"
            ),

            {
                type:"doughnut",

                data:{

                    labels:[
                        "Active Users",
                        "New Users"
                    ],

                    datasets:[{

                        data:[80,20],

                        backgroundColor:[
                            "#0f172a",
                            "#38bdf8"
                        ]
                    }]
                }
            }
        );

    }catch(error){

        console.log(error);
    }
}

loadAnalytics();