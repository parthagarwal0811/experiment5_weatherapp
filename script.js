function getWeather() {
    const cityInput = document.getElementById("city");
    const result = document.getElementById("result");
    const city = cityInput.value.trim();

    if (!city) {
        result.innerHTML = "⚠️ Please enter a city name";
        return;
    }

    const apiKey = "ae7b41cac843788836c5528948eadbc4"; // replace with new key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    result.innerHTML = "⏳ Loading...";

    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error("City not found");
            return res.json();
        })
        .then(data => {
            const { name } = data;
            const { temp, humidity } = data.main;
            const { description, icon } = data.weather[0];
            const windSpeed = data.wind.speed;

            const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

            result.innerHTML = `
                <img src="${iconUrl}" class="weather-icon">
                <h2>${name}</h2>
                <p>${description}</p>
                <h3>${temp} °C</h3>
                <p>💧 Humidity: ${humidity}%</p>
                <p>🌬 Wind: ${windSpeed} m/s</p>
            `;
        })
        .catch(err => {
            result.innerHTML = `❌ ${err.message}`;
        });
}

function getSuggestions() {
    const query = document.getElementById("city").value.trim();
    const list = document.getElementById("suggestions");

    if (query.length < 2) {
        list.innerHTML = "";
        return;
    }

    const apiKey = "ae7b41cac843788836c5528948eadbc4";

    // ✅ FIX: use HTTPS
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";

            data.forEach(item => {
                const li = document.createElement("li");

                // show city + country
                li.textContent = `${item.name}, ${item.country}`;

                li.onclick = () => {
                    const selectedCity = `${item.name}, ${item.country}`;

                    // fill input
                    document.getElementById("city").value = selectedCity;

                    // clear dropdown
                    list.innerHTML = "";

                    // ✅ fetch weather immediately
                    getWeather(selectedCity);
                };

                list.appendChild(li);
            });
        })
        .catch(() => {
            list.innerHTML = "";
        });
}