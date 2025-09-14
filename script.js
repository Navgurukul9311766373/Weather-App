const temperature = document.getElementById('temperature');
const weathericon = document.getElementById('weatherIcon');
const searchbtn = document.getElementById("searchbtn");
const input = document.querySelector('#input');
const humidity = document.querySelector('#humidity');
const wind = document.querySelector('#wind');
const cityName = document.getElementById('cityName');
const errorMessage = document.getElementById('errorMessage');

searchbtn.addEventListener("click", function () {
    searchWeather();
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchWeather();
    }
});

function searchWeather() {
    let city = input.value.trim();
    if (!city) {
        city = 'Delhi';
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8dd5e7b9768d4d2a5d4776ede5693e7f&units=metric`;

    async function myWeather() {
        try {
            errorMessage.style.display = 'none';
            const res = await fetch(url);
            
            if (!res.ok) {
                throw new Error('City not found');
            }
            
            const data = await res.json();
            console.log(data);
            
         
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            humidity.textContent = `${data.main.humidity}%`;
            wind.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
            cityName.textContent = `${data.name}, ${data.sys.country}`;
            
        
            const iconCode = data.weather[0].icon;
            weathericon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            weathericon.style.display = 'block';
            
        } catch (error) {
            console.error("Error fetching weather data:", error.message);
            errorMessage.textContent = "City not found. Please try again.";
            errorMessage.style.display = 'block';
            weathericon.style.display = 'none';
            cityName.textContent = '';
        }
    }

    myWeather();
}

// Load default weather on page load
window.addEventListener('load', function() {
    searchWeather();
});