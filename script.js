const apiKey = "cdb81b33e57770b2127ce2ec0a303555";

async function getWeather() {
    const result = document.getElementById("result");
    result.innerHTML = "Fetching weather... ⏳";

    if (!navigator.geolocation) {
        result.innerHTML = "<p class='error'>Geolocation not supported</p>";
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
            );

            const data = await response.json();

            if (data.cod !== 200) {
                result.innerHTML = `<p class="error">${data.message}</p>`;
                return;
            }

            result.innerHTML = `
                <p><strong>City:</strong> ${data.name}</p>
                <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
                <p><strong>Weather:</strong> ${data.weather[0].description}</p>
            `;
        } catch (error) {
            result.innerHTML = "<p class='error'>Error fetching weather data</p>";
        }
    }, () => {
        result.innerHTML = "<p class='error'>Location permission denied</p>";
    });
}
