import {
  formatTemperature,
  formatWind,
  getIconForCode,
  getDescriptionForCode,
  getHourlyIndex,
  convertUnits
} from './weather-utils.mjs';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

// Test 1: Temperature formatting
assert(formatTemperature(23, 'metric') === '23°C', 'Metric temperature formatting failed');
assert(formatTemperature(73.2, 'imperial') === '73°F', 'Imperial temperature formatting failed');

// Test 2: Wind formatting
assert(formatWind(12, 'metric') === '12 km/h', 'Metric wind formatting failed');
assert(formatWind(8, 'imperial') === '8 mph', 'Imperial wind formatting failed');

// Test 3: Weather icon and description mapping
assert(getIconForCode(0) === '☀️', 'Weather icon for code 0 failed');
assert(getDescriptionForCode(3) === 'Overcast', 'Weather description for code 3 failed');

// Test 4: Hourly index lookup
const hourly = { time: ['2026-06-07T10:00', '2026-06-07T11:00'] };
assert(getHourlyIndex(hourly, '2026-06-07T11:00') === 1, 'Hourly index lookup failed');

// Test 5: Unit conversion
const weatherPayload = {
  current_weather: { temperature: 0, windspeed: 16.09, apparent_temperature: 1 },
  daily: {
    temperature_2m_max: [0, 10],
    temperature_2m_min: [-2, 2]
  }
};
const converted = convertUnits(weatherPayload, 'imperial');
assert(Math.round(converted.current_weather.temperature) === 32, 'Temperature conversion failed');
assert(Math.round(converted.current_weather.windspeed) === 10, 'Windspeed conversion failed');
assert(Math.round(converted.daily.temperature_2m_max[1]) === 50, 'Daily max conversion failed');

console.log('All weather-utils tests passed.');
