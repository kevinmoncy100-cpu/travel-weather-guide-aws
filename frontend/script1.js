function login() {

    var user = document.getElementById("username").value.trim();
    var pass = document.getElementById("password").value.trim();
    var msg = document.getElementById("msg");

    fetch("users.json")
        .then(function(response) {
            return response.json();
        })
        .then(function(users) {

            var foundUser = users.find(function(u) {
                return u.username === user && u.password === pass;
            });

            if (!foundUser) {
                msg.innerHTML = "Invalid Username or Password!";
                msg.style.color = "red";
                return;
            }


            if (foundUser.role === "admin") {

                window.location.href = "admin-dashboard.html";

            } else {

                window.location.href = "home2.html";
            }

        })
        .catch(function(error) {
            msg.innerHTML = "Error loading users.json";
            msg.style.color = "red";
            console.log(error);
        });
}