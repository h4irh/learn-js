const API_KEY = 'hahahahahah';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const elements = {
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    currentCity: document.getElementById('current-city'),
    temp: document.getElementById('temp'),
    condition: document.getElementById('condition'),
    feelsLike: document.getElementById('feels-like'),
    wind: document.getElementById('wind'),
    humidity: document.getElementById('humidity'),
    visibility: document.getElementById('visibility'),
    pressure: document.getElementById('pressure'),
    time: document.getElementById('time'),
    hourlyContainer: document.getElementById('hourly-forecast')
};

async function getWeatherData(city) {
    try {
        const currentRes = await fetch(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`);
        if (!currentRes.ok) throw new Error('City not found');
        const currentData = await currentRes.json();
        
        const forecastRes = await fetch(`${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`);
        const forecastData = await forecastRes.json();

        updateCurrentWeather(currentData);
        updateForecast(forecastData);
        
        elements.searchInput.value = '';
    } catch (error) {
        alert(error.message);
    }
}

function updateCurrentWeather(data) {
    elements.currentCity.textContent = `${data.name}, ${data.sys.country}`;
    
    elements.temp.textContent = `${Math.round(data.main.temp)}°`;
    elements.condition.textContent = data.weather[0].main;
    elements.feelsLike.textContent = `Feels like ${Math.round(data.main.feels_like)}°`;
    
    elements.wind.textContent = `${data.wind.speed} m/s`;
    elements.humidity.textContent = `${data.main.humidity}%`;
    elements.visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    elements.pressure.textContent = `${data.main.pressure} hPa`;

    const now = new Date();
    elements.time.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function updateForecast(data) {
    elements.hourlyContainer.innerHTML = '';
    const forecastList = data.list.slice(0, 5); 

    forecastList.forEach(item => {
        const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const temp = Math.round(item.main.temp);
        const condition = item.weather[0].main;

        const el = document.createElement('div');
        el.className = 'forecast-item';
        el.innerHTML = `
            <span>${time}</span>
            <span>${condition}</span>
            <strong>${temp}°C</strong>
        `;
        elements.hourlyContainer.appendChild(el);
    });
}

function handleSearch() {
    const query = elements.searchInput.value.trim();
    if (query) getWeatherData(query);
}

elements.searchBtn.addEventListener('click', handleSearch);
elements.searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

getWeatherData('Jakarta');