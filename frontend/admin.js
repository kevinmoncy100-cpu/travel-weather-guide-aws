// GLOBAL VARIABLES

let userList = [];
let userToDelete = null;


// LOAD USERS FROM DATABASE

function loadUsers() {

    const token = localStorage.getItem("token");

    fetch(https: //travel-weather-guide-api.onrender.com/v1/user/list", {
        method: "GET",
        headers: { token: token }
    })
.then(res => res.json())
    .then(data => {

        userList = [];

        for (let i = 0; i < data.data.length; i++) {

            let u = data.data[i];

            userList.push({
                id: u._id,
                fname: u.username,
                lname: "",
                email: u.email,
                role: u.role === "admin" ? "Admin" : "Viewer"
            });
        }

        showTable();

    });
}


// DRAW TABLE

function showTable() {

    let searchText = document.getElementById("search-box").value.toLowerCase();

    let filtered = userList.filter(u => {
        let full = u.fname + " " + u.email;
        return full.toLowerCase().includes(searchText);
    });

    let tbody = document.getElementById("table-rows");
    tbody.innerHTML = "";

    for (let i = 0; i < filtered.length; i++) {

        let u = filtered[i];

        tbody.innerHTML += `
        <tr>
            <td><strong>${u.fname}</strong></td>
            <td>${u.email}</td>
            <td>${u.role}</td>
            <td>
                <button onclick="openDeletePopup('${u.id}')">Delete</button>
            </td>
        </tr>`;
    }

}


// OPEN ADD FORM

function openAddForm() {

    document.getElementById("in-fname").value = "";
    document.getElementById("in-lname").value = "";
    document.getElementById("in-email").value = "";
    document.getElementById("in-password").value = "";

    document.getElementById("form-bg").classList.add("visible");
    document.getElementById("form-popup").classList.add("visible");
}


// CLOSE ADD FORM

function closeAddForm() {

    document.getElementById("form-bg").classList.remove("visible");
    document.getElementById("form-popup").classList.remove("visible");
}


// CREATE USER

function saveUser() {

    let fname = document.getElementById("in-fname").value.trim();
    let lname = document.getElementById("in-lname").value.trim();
    let email = document.getElementById("in-email").value.trim();
    let password = document.getElementById("in-password").value.trim();
    let role = document.getElementById("in-role").value;

    if (fname === "" || email === "" || password === "") {
        alert("Please fill required fields");
        return;
    }

    fetch("https://travel-weather-guide-api.onrender.com/v1/user/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: fname,
                email: email,
                password: password,
                role: role === "Admin" ? "admin" : "user"
            })

        })
        .then(res => res.json())
        .then(data => {

            showToast("User created!", "green");

            closeAddForm();

            loadUsers();

        });

}


// DELETE USER

function openDeletePopup(id) {

    userToDelete = id;

    document.getElementById("del-bg").classList.add("visible");
    document.getElementById("del-popup").classList.add("visible");
}


function closeDeletePopup() {

    document.getElementById("del-bg").classList.remove("visible");
    document.getElementById("del-popup").classList.remove("visible");

    userToDelete = null;
}


function deleteUser() {

    const token = localStorage.getItem("token");

    fetch("https://travel-weather-guide-api.onrender.com/v1/user/delete/" + userToDelete, {
            method: "DELETE",
            headers: { token: token }
        })
        .then(res => res.json())
        .then(data => {

            showToast("User deleted!", "red");

            closeDeletePopup();

            loadUsers();
        });
}


function showToast(message, color) {

    let toast = document.getElementById("toast-msg");

    toast.textContent = message;

    toast.className = "toast " + color + " show";

    setTimeout(() => {
        toast.className = "toast";
    }, 3000);
}


loadUsers();