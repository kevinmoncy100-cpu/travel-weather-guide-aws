function validateForm() {

    let uid = document.getElementById("userid").value.trim();
    let pass = document.getElementById("password").value.trim();
    let name = document.getElementById("name").value.trim();
    let country = document.getElementById("country").value;
    let email = document.getElementById("email").value.trim();

    let gender = document.querySelector('input[name="gender"]:checked');

    document.getElementById("uidError").innerText = "";
    document.getElementById("passError").innerText = "";
    document.getElementById("nameError").innerText = "";
    document.getElementById("genderError").innerText = "";
    document.getElementById("countryError").innerText = "";
    document.getElementById("emailError").innerText = "";

    let valid = true;

    if (uid == "") {
        document.getElementById("uidError").innerText = "User ID is required";
        valid = false;
    } else if (uid.length < 4) {
        document.getElementById("uidError").innerText = "Username must be at least 4 letters";
        valid = false;
    }

    if (pass == "") {
        document.getElementById("passError").innerText = "Password is required";
        valid = false;
    } else if (pass.length < 3) {
        document.getElementById("passError").innerText = "Password must be at least 3 characters";
        valid = false;
    }

    if (name == "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    if (!gender) {
        document.getElementById("genderError").innerText = "Gender is required";
        valid = false;
    }

    if (country == "") {
        document.getElementById("countryError").innerText = "Select country";
        valid = false;
    }

    if (email == "") {
        document.getElementById("emailError").innerText = "Email is required";
        valid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Enter a valid email";
        valid = false;
    }

    if (!valid) {
        return false;
    }

    let userData = {
        username: uid,
        email: email,
        password: pass,
        address: "Not Provided",
        state: "Not Provided",
        country: country,
        role: "user"
    };

    fetch("https://travel-weather-guide-api.onrender.com/v1/user/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            alert(data.message);

            if (data.status == 200) {
                window.location.href = "home3.html";
            }

        })
        .catch(function(error) {
            alert("Server connection failed");
        });

    return false;
}