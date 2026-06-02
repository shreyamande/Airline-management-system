let selectedRole = "USER";

function setRole(role){

    selectedRole = role;

    if(role === "ADMIN"){

        alert("Admin Login Selected");

    }else{

        alert("User Login Selected");
    }
}

// LOGOUT FUNCTION
function logout(){

    localStorage.removeItem("token");

    localStorage.removeItem("userEmail");

    alert("Logged out successfully");

    window.location.href = "index.html";
}

document.getElementById("loginForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const loginData = {

        email:
        document.getElementById("email").value,

        password:
        document.getElementById("password").value
    };

    try{

        const response = await fetch(
            "http://localhost:8081/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify(loginData)
            }
        );

        if(!response.ok){

            throw new Error("Login Failed");
        }

        const result = await response.json();

        localStorage.setItem(
            "token",
            result.token
        );

        localStorage.setItem(
            "userEmail",
            loginData.email
        );

        const tokenPayload =
        JSON.parse(
            atob(
                result.token.split('.')[1]
            )
        );

        const actualRole =
        tokenPayload.role;

        if(selectedRole !== actualRole){

            alert(
                "Wrong Login Type Selected"
            );

            return;
        }

        alert(result.message);

        if(actualRole === "ADMIN"){

            window.location.href =
                "admin.html";

        }else{

            window.location.href =
                "flights.html";
        }

    }catch(error){

        console.log(error);

        alert("Login Failed");
    }

});