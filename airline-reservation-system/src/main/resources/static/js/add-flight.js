document.getElementById(
    "addFlightForm"
)
.addEventListener(
    "submit",
    async function(e){

        e.preventDefault();

        const flightData = {

            flightNumber:
            document.getElementById(
                "flightNumber"
            ).value,

            airlineName:
            document.getElementById(
                "airlineName"
            ).value,

            source:
            document.getElementById(
                "source"
            ).value,

            destination:
            document.getElementById(
                "destination"
            ).value,

            departureDate:
            document.getElementById(
                "departureDate"
            ).value,

            departureTime:
            document.getElementById(
                "departureTime"
            ).value,

            price:
            document.getElementById(
                "price"
            ).value,

            availableSeats:
            document.getElementById(
                "availableSeats"
            ).value
        };

        try{

            const response =
            await fetch(
                "http://localhost:8081/api/flights/add",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify(
                        flightData
                    )
                }
            );

            if(response.ok){

                alert(
                    "Flight Added Successfully ✈"
                );

                document.getElementById(
                    "addFlightForm"
                ).reset();

            }else{

                alert(
                    "Failed To Add Flight"
                );
            }

        }catch(error){

            console.log(error);
        }
    }
);