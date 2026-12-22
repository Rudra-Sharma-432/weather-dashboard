# SkyPulse Weather Dashboard

A collaborative, multi-tab weather and air quality dashboard built with HTML, CSS, and vanilla JavaScript. Powered by the free Open-Meteo APIs (Geocoding, Weather Forecast, and Air Quality).

## Features
- **Live Weather:** Current temperature, feels like, humidity, wind speed, UV index, AQI meter (PM2.5/PM10), and rule-based Smart Advisor tips.
- **Forecast & Analytics:** 12-hour and 7-day views with dynamic filtering (rainy, warm) and sorting (time, temperature, wind speed).
- **Saved Cities:** Pin and compare multiple cities side-by-side with `localStorage` persistence.
- **UX Details:** Debounced city search autocomplete, °C/°F unit toggle, auto-dismissing toast notifications, and keyboard shortcuts (`/` to search, `Esc` to close).

## Tech Stack
- HTML5, CSS3 (Glassmorphism, CSS Variables)
- Vanilla JavaScript (ES6+ Modules, `fetch` API, DOM Manipulation, `localStorage`, `setTimeout`)
- Open-Meteo APIs (no API keys required)