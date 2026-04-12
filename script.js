const apiKey = "ae7b41cac843788836c5528948eadbc4";

function getWeather(cityName) {
    const city = cityName || document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (!city) return;

    result.classList.remove("hidden");
    result.innerHTML = "⏳ Loading...";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            const icon = data.weather[0].icon;
            setWeatherBackground(data.weather[0].main);

            result.innerHTML = `
                <h2>${data.name}</h2>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
                <h3>${data.main.temp}°C</h3>
                <p>${data.weather[0].description}</p>

                <div class="weather-grid">
                    <div class="box">💧 ${data.main.humidity}%</div>
                    <div class="box">🌬 ${data.wind.speed} m/s</div>
                    <div class="box">🌡 Feels: ${data.main.feels_like}°C</div>
                    <div class="box">ضغط: ${data.main.pressure} hPa</div>
                </div>
            `;
        });
}

/* Location Weather */
function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords;

        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`)
            .then(res => res.json())
            .then(data => {
                getWeather(data.name);
            });
    });
}

/* Suggestions */
function getSuggestions() {
    const query = document.getElementById("city").value;
    const list = document.getElementById("suggestions");

    if (query.length < 2) return list.innerHTML = "";

    fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            data.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.name}, ${item.country}`;

                li.onclick = () => {
                    document.getElementById("city").value = item.name;
                    list.innerHTML = "";
                    getWeather(item.name);
                };

                list.appendChild(li);
            });
        });
}   

function setWeatherBackground(condition) {
    const body = document.body;

    let gradient = "";

    switch (condition.toLowerCase()) {
        case "clear":
            gradient = "linear-gradient(-45deg, #fceabb, #f8b500, #ffdd00, #ff9a00)";
            break;

        case "clouds":
            gradient = "linear-gradient(-45deg, #d7d2cc, #304352, #cfd9df, #e2ebf0)";
            break;

        case "rain":
        case "drizzle":
            gradient = "linear-gradient(-45deg, #4b6cb7, #182848, #355c7d, #6c5b7b)";
            break;

        case "thunderstorm":
            gradient = "linear-gradient(-45deg, #141e30, #243b55, #000000, #434343)";
            break;

        case "snow":
            gradient = "linear-gradient(-45deg, #e6dada, #274046, #ffffff, #d3cce3)";
            break;

        default:
            gradient = "linear-gradient(-45deg, #4facfe, #00f2fe)";
    }

    body.style.background = gradient;
    body.style.backgroundSize = "400% 400%";
    body.style.animation = "gradientMove 12s ease infinite";
}

