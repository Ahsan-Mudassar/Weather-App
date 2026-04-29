
let temp = document.getElementById("temp")
let weatherInput = document.getElementById("weather-input");
let searchBtn = document.getElementById("search-btn")
let city = document.getElementById("city")
let humidity = document.getElementById("humidity")
let windSpeed = document.getElementById("windspeed")
let cloud = document.getElementById("cloud")
let weatherData = document.querySelector(".weather-data")
let loader = document.querySelector(".loader")

const API_KEY = "199abd822c8e59ea36782ea3d2d339f8"


async function WeatherForcast() {
    try {
        loader.style.display = "block";
        weatherData.style.display = "none";

        let url = `https://api.openweathermap.org/data/2.5/weather?q=${weatherInput?.value}&APPID=${API_KEY}&units=metric`
        let data = await fetch(url)
        let response = await data.json()

        loader.style.display = "none";
        weatherData.style.display = "block";
        
        if (response.cod !== 200) {
            weatherData.style.display = "none";
            loader.style.display = "none";
            alert(response.message)
            return;
        }

        displayWeather(response)
    } catch (error) {
        console.log('error fetching data:', error);
    }
}

function displayWeather(response) {

    temp.innerHTML = `<h1>${Math.round(response.main.temp)}&deg;C</h1>`
    city.innerHTML = `<p>${response.name},<span>${response.sys.country}</span></p>`
    humidity.innerHTML = `<p>${response.main.humidity}%</p>`
    windSpeed.innerHTML = `<p>${Math.round(response.wind.speed * 3.6)}km/h</p>`
    cloud.innerHTML = `<p>${response.clouds.all}%</p>`
}

searchBtn?.addEventListener('click', () => {
    if (weatherInput?.value === '') {
        alert("enter any city name...")
    } else {
        WeatherForcast();
    }
})
