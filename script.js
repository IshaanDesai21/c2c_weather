const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const messageArea = document.getElementById('messageArea');
const weatherContent = document.getElementById('weatherContent');
const weatherCity = document.getElementById('weatherCity');
const weatherDate = document.getElementById('weatherDate');
const weatherIcon = document.getElementById('weatherIcon');
const weatherTemp = document.getElementById('weatherTemp');
const weatherCondition = document.getElementById('weatherCondition');
const weatherFeels = document.getElementById('weatherFeels');
const weatherHumidity = document.getElementById('weatherHumidity');
const weatherWind = document.getElementById('weatherWind');
const weatherSunrise = document.getElementById('weatherSunrise');
const weatherSunset = document.getElementById('weatherSunset');
const forecastContainer = document.getElementById('forecastContainer');
const searchHistoryList = document.getElementById('searchHistory');
const unitToggle = document.getElementById('unitToggle');
const themeToggle = document.getElementById('themeToggle');

const STORAGE_KEYS = {
  history: 'weather-dashboard-history',
  theme: 'weather-dashboard-theme',
  units: 'weather-dashboard-units'
};

const weatherEmojiMap = {
  0: '☀️',
  1: '🌤️',
  2: '⛅',
  3: '☁️',
  45: '🌫️',
  48: '🌫️',
  51: '🌧️',
  53: '🌧️',
  55: '🌧️',
  56: '🌧️',
  57: '🌧️',
  61: '🌦️',
  63: '🌧️',
  65: '🌧️',
  66: '🌧️',
  67: '🌧️',
  71: '🌨️',
  73: '🌨️',
  75: '🌨️',
  77: '🌨️',
  80: '🌧️',
  81: '🌧️',
  82: '⛈️',
  85: '🌨️',
  86: '🌨️',
  95: '⛈️',
  96: '🌩️',
  99: '🌩️'
};

const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Heavy freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Rain showers',
  81: 'Moderate showers',
  82: 'Violent showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with heavy hail'
};

let currentData = null;
let currentUnits = localStorage.getItem(STORAGE_KEYS.units) || 'metric';

function setLoading(isLoading) {
  const button = document.getElementById('searchButton');
  if (isLoading) {
    button.textContent = 'Loading…';
    button.disabled = true;
  } else {
    button.textContent = 'Search';
    button.disabled = false;
  }
}

function showError(message) {
  messageArea.textContent = message;
  weatherContent.classList.add('hidden');
}

function clearMessage() {
  messageArea.textContent = '';
}

async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to retrieve location information.');
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('No matching city found. Please try a different name.');
  }

  return data.results[0];
}

async function getWeather(lat, lon, timezone) {
  const daily = [
    'weathercode',
    'temperature_2m_max',
    'temperature_2m_min',
    'sunrise',
    'sunset'
  ].join(',');
  const hourly = ['relativehumidity_2m', 'apparent_temperature'].join(',');

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=${daily}&hourly=${hourly}&timezone=${encodeURIComponent(timezone)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Weather service unavailable. Please try again later.');
  }

  return response.json();
}

function getIconForCode(code) {
  return weatherEmojiMap[code] || '❆';
}

function getDescriptionForCode(code) {
  return weatherDescriptions[code] || 'Weather data unavailable';
}

function formatTemperature(value) {
  return `${Math.round(value)}°${currentUnits === 'metric' ? 'C' : 'F'}`;
}

function formatWind(speed) {
  return `${Math.round(speed)} ${currentUnits === 'metric' ? 'km/h' : 'mph'}`;
}

function formatDateTime(dateString, timezone) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone
  }).format(date);
}

function formatTime(dateString, timezone) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone
  }).format(date);
}

function getHourlyIndex(hourly, time) {
  return hourly?.time?.indexOf(time) ?? 0;
}

function convertUnits(weather) {
  if (!weather) return weather;
  if (currentUnits === 'imperial') {
    return {
      ...weather,
      current_weather: {
        ...weather.current_weather,
        temperature: weather.current_weather.temperature * 9 / 5 + 32,
        windspeed: weather.current_weather.windspeed / 1.609,
        apparent_temperature: weather.current_weather.apparent_temperature !== undefined
          ? weather.current_weather.apparent_temperature * 9 / 5 + 32
          : undefined
      },
      daily: {
        ...weather.daily,
        temperature_2m_max: weather.daily.temperature_2m_max.map((value) => value * 9 / 5 + 32),
        temperature_2m_min: weather.daily.temperature_2m_min.map((value) => value * 9 / 5 + 32)
      }
    };
  }

  return weather;
}

function renderCurrentWeather(location, weather) {
  const current = weather.current_weather;
  const weatherCode = current.weathercode;
  const icon = getIconForCode(weatherCode);
  const description = getDescriptionForCode(weatherCode);
  const index = getHourlyIndex(weather.hourly, current.time);
  const feelsTemp = current.apparent_temperature !== undefined
    ? current.apparent_temperature
    : weather.hourly?.apparent_temperature?.[index] ?? current.temperature;
  const humidityValue = weather.hourly?.relativehumidity_2m?.[index];

  weatherCity.textContent = `${location.name}, ${location.country || ''}`.trim();
  weatherDate.textContent = formatDateTime(current.time, weather.timezone);
  weatherIcon.textContent = icon;
  weatherTemp.textContent = formatTemperature(current.temperature);
  weatherCondition.textContent = description;
  weatherFeels.textContent = formatTemperature(feelsTemp);
  weatherHumidity.textContent = humidityValue !== undefined ? `${Math.round(humidityValue)}%` : '–';
  weatherWind.textContent = formatWind(current.windspeed);
  weatherSunrise.textContent = formatTime(weather.daily.sunrise[0], weather.timezone);
  weatherSunset.textContent = formatTime(weather.daily.sunset[0], weather.timezone);
}

function renderForecast(weather) {
  forecastContainer.innerHTML = '';
  const { time, temperature_2m_max, temperature_2m_min, weathercode } = weather.daily;
  const items = time.slice(1, 6).map((dateString, index) => ({
    date: dateString,
    max: temperature_2m_max[index + 1],
    min: temperature_2m_min[index + 1],
    code: weathercode[index + 1]
  }));

  items.forEach((item) => {
    const dayName = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: weather.timezone }).format(new Date(item.date));
    const icon = getIconForCode(item.code);
    const description = getDescriptionForCode(item.code);

    const forecastCard = document.createElement('div');
    forecastCard.className = 'forecast-day';
    forecastCard.innerHTML = `
      <p>${dayName}</p>
      <div class="forecast-icon">${icon}</div>
      <strong>${formatTemperature(item.max)} / ${formatTemperature(item.min)}</strong>
      <p>${description}</p>
    `;
    forecastContainer.appendChild(forecastCard);
  });
}

function saveSearchHistory(city) {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
  const normalized = city.trim();
  const updated = [normalized, ...stored.filter((item) => item.toLowerCase() !== normalized.toLowerCase())].slice(0, 6);
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(updated));
  renderSearchHistory();
}

function renderSearchHistory() {
  const searches = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
  searchHistoryList.innerHTML = '';

  searches.forEach((city) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = city;
    button.addEventListener('click', () => {
      cityInput.value = city;
      fetchWeather(city);
    });
    searchHistoryList.appendChild(button);
  });
}

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? 'Light' : 'Dark';
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function applyUnits(units) {
  currentUnits = units;
  unitToggle.textContent = units === 'metric' ? '°C' : '°F';
  localStorage.setItem(STORAGE_KEYS.units, units);
  if (currentData) {
    updateRenderedWeather(currentData);
  }
}

function updateRenderedWeather(payload) {
  const converted = convertUnits(payload.weather);
  renderCurrentWeather(payload.location, converted);
  renderForecast(converted);
  weatherContent.classList.remove('hidden');
}

async function fetchWeather(city) {
  const trimmed = city.trim();
  if (!trimmed) {
    showError('Please enter a city name to search.');
    return;
  }

  setLoading(true);
  clearMessage();
  try {
    const location = await getCoordinates(trimmed);
    const weather = await getWeather(location.latitude, location.longitude, location.timezone || 'auto');
    currentData = { location, weather };
    saveSearchHistory(location.name);
    updateRenderedWeather(currentData);
  } catch (error) {
    showError(error.message || 'An unexpected error occurred.');
  } finally {
    setLoading(false);
  }
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  fetchWeather(cityInput.value);
});

unitToggle.addEventListener('click', () => {
  applyUnits(currentUnits === 'metric' ? 'imperial' : 'metric');
});

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(nextTheme);
});

function init() {
  renderSearchHistory();
  applyUnits(currentUnits);

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  applyTheme(savedTheme);

  const defaultCity = 'New York';
  cityInput.value = defaultCity;
  fetchWeather(defaultCity);
}

init();
