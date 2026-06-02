document.getElementById("paymentForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const bookingData =
    JSON.parse(
        localStorage.getItem("bookingData")
    );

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

        await response.json();

        alert(
            "Payment Successful & Ticket Booked ✈"
        );

        window.location.href =
            "history.html";

    }catch(error){

        console.log(error);

        alert("Payment Failed");
    }

});