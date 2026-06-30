const apiKey = "5ec67980d5c048296dbc389b375421b7";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();

        document.getElementById("weather").innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">

            <h3>${data.main.temp} °C</h3>

            <p><strong>Weather:</strong> ${data.weather[0].description}</p>

            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>

            <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>

            <p><strong>Feels Like:</strong> ${data.main.feels_like} °C</p>
        `;

    } catch (error) {

        document.getElementById("weather").innerHTML = `
            <p style="color:red;">${error.message}</p>
        `;

    }
}