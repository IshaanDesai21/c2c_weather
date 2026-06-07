# Weather Dashboard

A responsive weather dashboard built with vanilla HTML, CSS, and JavaScript using the free Open-Meteo API. Users can search cities, view current weather, a 5-day forecast, and toggle between Celsius/Fahrenheit and light/dark themes.

## Features

- City search with full Open-Meteo geocoding
- Current weather including temperature, feels-like, humidity, wind speed, sunrise, and sunset
- 5-day forecast cards with icons and descriptions
- Dark mode and Celsius/Fahrenheit toggle
- Recent search history stored in `localStorage`
- Responsive design optimized for desktop and mobile

## Setup

1. Open `index.html` directly in your browser, or run a local server:

```bash
cd /Users/ishaandesai/Documents/c2c_weather
python3 -m http.server 8000
```

2. Open `http://localhost:8000` in your browser.

## Usage

- Enter a city in the search bar and click `Search`
- Use the `°C` / `°F` button to toggle units
- Use the `Dark` / `Light` button to switch themes
- Click a recent search to reload that city quickly

## Tests

Run the utility tests with Node:

```bash
cd /Users/ishaandesai/Documents/c2c_weather
node weather-utils.test.mjs
```

## Notes

- This project does not require an API key because it uses Open-Meteo.
- If a city cannot be found or the network fails, the UI displays a friendly error message.
