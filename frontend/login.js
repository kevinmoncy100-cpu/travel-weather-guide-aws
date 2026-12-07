async function submitLogin() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let msg = document.getElementById("msg");

    if (username === "" || password === "") {

        msg.innerHTML = "Please enter username and password!";
        msg.style.color = "red";
        return;
    }

    try {

        const response = await fetch("https://travel-weather-guide-api.onrender.com/v1/user/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: username,
                password: password
            })

        });

        const data = await response.json();

        if (!response.ok) {

            msg.innerHTML = data.message || "Invalid credentials!";
            msg.style.color = "red";
            return;
        }

        if (data.data && data.data.token) {
            localStorage.setItem("token", data.data.token);
        }

        msg.innerHTML = "Login successful!";
        msg.style.color = "green";


        setTimeout(function() {
            if (data.data.user.role === "admin") {
                window.location.href = "admin.html";
            } else {
                window.location.href = "home3.html";
            }
        }, 1000);

    } catch (error) {
        msg.innerHTML = "Server error. Please try again.";
        msg.style.color = "red";
    }
}

function showReset() {
    let user = document.getElementById("username").value.trim();
    let msg = document.getElementById("msg");
    if (user === "") {
        msg.innerHTML = "Please enter username first!";
        msg.style.color = "red";
        return;
    }
    document.getElementById("resetBox").style.display = "block";
    msg.innerHTML = "Set a new password below";
    msg.style.color = "blue";
}

async function updatePassword() {
    let username = document.getElementById("username").value.trim();
    let newPass = document.getElementById("newPassword").value.trim();
    let confirmPass = document.getElementById("confirmPassword").value.trim();
    let msg = document.getElementById("msg");
    if (newPass.length < 7 || newPass.length > 12) {
        msg.innerHTML = "Password must be 7–12 characters";
        msg.style.color = "red";
        return;
    }
    if (newPass !== confirmPass) {
        msg.innerHTML = "Passwords do not match!";
        msg.style.color = "red";
        return;
    }
    try {
        const response = await fetch("https://travel-weather-guide-api.onrender.com/v1/user/resetPassword", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: newPass
            })
        });
        const data = await response.json();
        if (!response.ok) {
            msg.innerHTML = data.message || "Error resetting password";
            msg.style.color = "red";
            return;
        }
        msg.innerHTML = "Password updated successfully!";
        msg.style.color = "green";
        document.getElementById("password").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("confirmPassword").value = "";
        document.getElementById("resetBox").style.display = "none";
    } catch (error) {
        msg.innerHTML = "Server error. Try again.";
        msg.style.color = "red";

    }
}