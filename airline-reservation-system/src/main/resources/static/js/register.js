document.getElementById("registerForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const userData = {

        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        phoneNumber: document.getElementById("phoneNumber").value
    };

    try{

        const response = await fetch(
            "http://localhost:8081/api/auth/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            }
        );

        const result = await response.text();

        alert(result);

        window.location.href = "login.html";

    }catch(error){

        alert("Registration Failed");
        console.log(error);
    }

});