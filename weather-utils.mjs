export const WEATHER_EMOJI_MAP = {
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

export const WEATHER_DESCRIPTIONS = {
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

export function formatTemperature(value, units = 'metric') {
  return `${Math.round(value)}°${units === 'metric' ? 'C' : 'F'}`;
}

export function formatWind(speed, units = 'metric') {
  return `${Math.round(speed)} ${units === 'metric' ? 'km/h' : 'mph'}`;
}

export function getIconForCode(code) {
  return WEATHER_EMOJI_MAP[code] || '❆';
}

export function getDescriptionForCode(code) {
  return WEATHER_DESCRIPTIONS[code] || 'Weather data unavailable';
}

export function formatDateTime(dateString, timezone) {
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

export function formatTime(dateString, timezone) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone
  }).format(date);
}

export function getHourlyIndex(hourly, time) {
  return hourly?.time?.indexOf(time) ?? 0;
}

export function convertUnits(weather, units = 'metric') {
  if (!weather) return weather;

  if (units === 'imperial') {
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
