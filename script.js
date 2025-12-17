const getWeatherBtn = document.getElementById("get-weather-btn");
const selectEl = document.getElementById("city");

const cityName = document.getElementById("city-name");
const mainTemp = document.getElementById("main-temperature");
const statusWeather = document.getElementById("weather-status");
const icon = document.getElementById("weather-icon");
require ("dotenv").config();

const weatherAPI = process.env.WEATHER_API_KEY

async function getWeather(city) {
  try {
    const res = await fetch(weatherAPI + city.trim());
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error); 
    return null;
  }
}

async function showWeather(city) {
  try {
    const data = await getWeather(city);

    if (!data) throw new Error("No data returned from API");


    cityName.textContent = data?.name ?? "N/A";
    mainTemp.textContent = data?.main?.temp != null ? `${data.main.temp.toFixed(1)} °C` : "N/A";

    const weatherItem = data?.weather?.[0]; // 
    statusWeather.textContent = weatherItem?.main ?? "N/A";

    if (weatherItem?.icon) {
      const iconSrc = /^https?:\/\//i.test(weatherItem.icon)
        ? weatherItem.icon
        : `https://openweathermap.org/img/wn/${weatherItem.icon}@2x.png`;
      icon.setAttribute("src", iconSrc);
      icon.setAttribute("alt", weatherItem.description ?? "weather icon");
    } else {
      icon.removeAttribute("src");
      icon.setAttribute("alt", "no icon");
    }


    const setText = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = value ?? "N/A";
    };

    setText("#feels-like", data?.main?.feels_like != null ? `${data.main.feels_like.toFixed(1)} °C` : "N/A");
    setText("#humidity", data?.main?.humidity != null ? `${data.main.humidity} %` : "N/A");
    setText("#wind", data?.wind?.speed != null ? `${data.wind.speed.toFixed(1)} m/s` : "N/A");
    setText("#wind-gust", data?.wind?.gust != null ? `${data.wind.gust.toFixed(1)} m/s` : "N/A");
    setText("#weather-main", data?.weather[0]?.main != null ? `${data.weather[0].main}` : "N/A");
    setText("#location", data?.name ?? "Unknown location");

  } catch (error) {
    alert("Something went wrong, please try again later");
  }
}

getWeatherBtn.addEventListener("click", () => {
  const city = selectEl.value
  
  showWeather(city);
});
