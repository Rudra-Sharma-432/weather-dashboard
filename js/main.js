// DOM references only - logic to be added in issues
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("search-btn");
const unitBtn = document.getElementById("unit-btn");
const pinBtn = document.getElementById("pin-btn");

const liveSection = document.getElementById("live-section");
const forecastSection = document.getElementById("forecast-section");
const savedSection = document.getElementById("saved-section");

const tabLive = document.getElementById("tab-live");
const tabForecast = document.getElementById("tab-forecast");
const tabSaved = document.getElementById("tab-saved");

// TODO: hide forecast & saved tabs by default and add click listeners
// TODO: fetch weather + AQI from Open-Meteo API
// TODO: add debounce using setTimeout for search