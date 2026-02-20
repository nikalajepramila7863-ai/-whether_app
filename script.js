const apiKey = "0c8c61e6534793500b41ed10fc8700d3";

// Country code to country name mapping
const countryNames = {
    "US": "United States", "GB": "United Kingdom", "IN": "India", "CA": "Canada",
    "AU": "Australia", "JP": "Japan", "DE": "Germany", "FR": "France",
    "IT": "Italy", "ES": "Spain", "BR": "Brazil", "MX": "Mexico",
    "ZA": "South Africa", "RU": "Russia", "CN": "China", "KR": "South Korea",
    "NZ": "New Zealand", "SG": "Singapore", "AE": "United Arab Emirates",
    "SA": "Saudi Arabia", "SE": "Sweden", "NO": "Norway", "DK": "Denmark",
    "NL": "Netherlands", "BE": "Belgium", "CH": "Switzerland", "AT": "Austria",
    "PL": "Poland", "CZ": "Czech Republic", "GR": "Greece", "PT": "Portugal",
    "TR": "Turkey", "IL": "Israel", "ID": "Indonesia", "TH": "Thailand",
    "MY": "Malaysia", "PH": "Philippines", "VN": "Vietnam", "HK": "Hong Kong",
    "PK": "Pakistan", "NG": "Nigeria", "EG": "Egypt", "KE": "Kenya",
    "AR": "Argentina", "CL": "Chile", "PE": "Peru", "CO": "Colombia",
    "VE": "Venezuela", "EC": "Ecuador", "UY": "Uruguay", "PY": "Paraguay"
};

function getCountryName(code) {
    return countryNames[code] || code;
}

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const loader = document.getElementById("loader");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("error");
const body = document.getElementById("body");
const historyItems = document.getElementById("historyItems");
const searchHistory = document.getElementById("searchHistory");

let recentSearches = JSON.parse(localStorage.getItem("weatherSearches")) || [];

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if (city !== "") {
            getWeather(city);
        }
    }
});

function addToHistory(city) {
    if (!recentSearches.includes(city)) {
        recentSearches.unshift(city);
        if (recentSearches.length > 5) {
            recentSearches.pop();
        }
        localStorage.setItem("weatherSearches", JSON.stringify(recentSearches));
        renderHistory();
    }
}

function renderHistory() {
    historyItems.innerHTML = "";
    if (recentSearches.length === 0) {
        searchHistory.classList.remove("show");
        return;
    }
    searchHistory.classList.add("show");
    recentSearches.forEach((city) => {
        const item = document.createElement("button");
        item.className = "history-item";
        item.textContent = city;
        item.onclick = () => getWeather(city);
        historyItems.appendChild(item);
    });
}

function applyWeatherTheme(description) {
    const desc = description.toLowerCase();
    body.classList.remove("clear", "cloudy", "rainy", "snowy", "stormy");
    
    if (desc.includes("clear") || desc.includes("sunny")) {
        body.classList.add("clear");
    } else if (desc.includes("cloud")) {
        body.classList.add("cloudy");
    } else if (desc.includes("rain")) {
        body.classList.add("rainy");
    } else if (desc.includes("snow")) {
        body.classList.add("snowy");
    } else if (desc.includes("storm") || desc.includes("thunder")) {
        body.classList.add("stormy");
    }
}

async function getWeather(city) {
    try {
        loader.style.display = "block";
        weatherCard.style.display = "none";
        errorMsg.innerText = "";

        console.log(`🔍 Searching for: ${city}`);

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        console.log(`✅ Weather found:`, data);
        addToHistory(city);
        showWeather(data);
        cityInput.value = "";

    } catch (error) {
        console.error(`❌ Error:`, error.message);
        errorMsg.innerText = `❌ ${error.message} - Please check the city name`;
        weatherCard.style.display = "none";
    } finally {
        loader.style.display = "none";
    }
}

function showWeather(data) {
    const visibilityKm = (data.visibility / 1000).toFixed(1);
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const description = data.weather[0].description;
    const countryName = getCountryName(data.sys.country);
    const latitude = data.coord.lat.toFixed(2);
    const longitude = data.coord.lon.toFixed(2);
    
    const now = new Date();
    const dateTime = now.toLocaleDateString("en-US", { 
        weekday: "short", 
        month: "short", 
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
    
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("location").innerText = `📍 ${countryName}`;
    document.getElementById("coordinates").innerText = `${latitude}°N, ${longitude}°E`;
    document.getElementById("dateTime").innerText = dateTime;
    document.getElementById("temperature").innerText = `${temp}°C`;
    document.getElementById("description").innerText = description;
    document.getElementById("feelsLike").innerText = `Feels like ${feelsLike}°C`;
    document.getElementById("humidity").innerText = `${data.main.humidity}%`;
    document.getElementById("windSpeed").innerText = `${data.wind.speed} m/s`;
    document.getElementById("pressure").innerText = `${data.main.pressure} hPa`;
    document.getElementById("visibility").innerText = `${visibilityKm} km`;
    document.getElementById("feelsLikeValue").innerText = `${feelsLike}°C`;

    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    applyWeatherTheme(description);
    weatherCard.style.display = "block";
}

renderHistory();
