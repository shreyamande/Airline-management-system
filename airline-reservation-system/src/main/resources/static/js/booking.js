document.getElementById("bookingForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const flightId =
    localStorage.getItem("flightId");

    const bookingData = {

        flightId: flightId,
        fullName: document.getElementById("fullName").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        passportNumber: document.getElementById("passportNumber").value,
        numberOfSeats: document.getElementById("numberOfSeats").value
    };

    try{

        const response = await fetch(
            "http://localhost:8081/api/bookings/book",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            }
        );

        const result = await response.json();

        alert("Booking Successful!");

		localStorage.setItem(
		    "bookingData",
		    JSON.stringify(bookingData)
		);

		window.location.href =
		    "payment.html";

    }catch(error){

        alert("Booking Failed");
        console.log(error);
    }

});