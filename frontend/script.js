const apiKey = "d91122b65fdf56a0fdba6bbe0bbd6082";
function searchTrip() {
    var city = document.getElementById("destination").value;
    var date = document.getElementById("travel-date").value;
    if (city === "" || date === "") {
        alert("Please enter city and date");
        return;
    }
    getWeather(city, date);
}
async function getWeather(city, selectedDate) {
    try {
        var response = await fetch(
            "https://api.openweathermap.org/data/2.5/forecast?q=" +
            city +
            "&appid=" +
            apiKey +
            "&units=metric"
        );
        var data = await response.json();

        if (data.cod !== "200") {
            alert("City not found");
            return;
        }
        var forecast = data.list.find(function(item) {
            return item.dt_txt.includes(selectedDate);
        });
        if (!forecast) {
            alert("Weather available only for next 5 days");
            return;
        }
        var temp = forecast.main.temp;
        var condition = forecast.weather[0].main;
        var humidity = forecast.main.humidity;
        var wind = forecast.wind.speed;
        var description = forecast.weather[0].description;
        var message = "";
        var color = "";

        if (temp >= 18 && temp <= 30 && condition !== "Rain") {

            message = "🟢 Great time to visit!";
            color = "lightgreen";
        } else {
            message = "🔴 Not the best time to visit.";
            color = "red";
        }
        document.getElementById("weather-result").innerHTML =

            "<b>City:</b> " + city + "<br>" +
            "<b>Date:</b> " + selectedDate + "<br>" +
            "<b>Temperature:</b> " + temp + "°C<br>" +
            "<b>Humidity:</b> " + humidity + "%<br>" +
            "<b>Wind Speed:</b> " + wind + " m/s<br>" +
            "<b>Condition:</b> " + description + "<br><br>" +

            "<span style='color:" + color + "; font-size:18px; font-weight:bold;'>" +
            message +
            "</span>";
    } catch (error) {
        alert("Something went wrong");
    }
}

function openImage(img) {
    var popup = document.getElementById("imagePopup");
    var popupImg = document.getElementById("popupImg");
    popup.style.display = "flex";
    popupImg.src = img.src;
}

function closeImage() {
    document.getElementById("imagePopup").style.display = "none";
}