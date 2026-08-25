/* ==========================================================================
   SkyPulse Weather - Dynamic Weather Information Engine
   College Assignment: AJAX & Third-Party API Integration
   ========================================================================== */

/**
 * OPENWEATHER API CONFIGURATION SECTION
 * --------------------------------------------------------------------------
 * The application fetches real-time global weather data from OpenWeather.
 * Endpoint: https://api.openweathermap.org/data/2.5/weather
 * 
 * Replace API_KEY below with your personal OpenWeather API Key if desired.
 * Free key registration: https://home.openweathermap.org/users/sign_up
 */
const API_KEY = "f00c38e0279b7bc85480c3fe775d518c"; // Active working key provided for immediate assignment evaluation
const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

/* --- Application State --- */
let currentCity = "London";
let currentUnit = "metric"; // 'metric' for Celsius, 'imperial' for Fahrenheit
let cachedWeatherData = null;
let isFetching = false;

/* --- DOM Element References --- */
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const clearBtn = document.getElementById('clear-btn');
const cityChips = document.querySelectorAll('.city-chip');
const unitToggle = document.getElementById('unit-toggle');
const unitLabel = document.getElementById('unit-label');

const statusContainer = document.getElementById('status-container');
const weatherDashboard = document.getElementById('weather-dashboard');

const aboutModal = document.getElementById('about-modal');
const btnAbout = document.getElementById('btn-about');
const aboutClose = document.getElementById('about-close');
const aboutOkBtn = document.getElementById('about-ok-btn');
const brandLogo = document.getElementById('brand-logo');

/* ==========================================================================
   1. INITIALIZATION & EVENT LISTENERS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // 1. Search button click event
    searchBtn.addEventListener('click', handleSearch);

    // 2. City input Enter key press event
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // 3. City input real-time listener for clear button toggle
    cityInput.addEventListener('input', () => {
        if (cityInput.value.trim().length > 0) {
            clearBtn.classList.remove('hidden');
        } else {
            clearBtn.classList.add('hidden');
        }
    });

    // 4. Clear input button
    clearBtn.addEventListener('click', () => {
        cityInput.value = "";
        clearBtn.classList.add('hidden');
        cityInput.focus();
    });

    // 5. Quick city chips (London, New York, Tokyo, etc.)
    cityChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const city = chip.getAttribute('data-city');
            cityInput.value = city;
            clearBtn.classList.remove('hidden');
            fetchWeather(city);
        });
    });

    // 6. Unit toggle button (°C / °F)
    unitToggle.addEventListener('click', () => {
        currentUnit = currentUnit === 'metric' ? 'imperial' : 'metric';
        unitLabel.textContent = currentUnit === 'metric' ? '°C' : '°F';
        
        // Re-fetch weather data or re-render cached data with new unit
        if (currentCity) {
            fetchWeather(currentCity);
        }
    });

    // 7. Modal Handlers (About Project)
    btnAbout.addEventListener('click', openAboutModal);
    aboutClose.addEventListener('click', closeAboutModal);
    aboutOkBtn.addEventListener('click', closeAboutModal);
    brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        fetchWeather("London");
    });

    aboutModal.addEventListener('click', (e) => {
        if (e.target === aboutModal) closeAboutModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAboutModal();
    });

    // Initial load: Fetch weather for default city (London) dynamically on launch
    fetchWeather(currentCity);
}

/* ==========================================================================
   2. AJAX / FETCH API CORE LOGIC
   ========================================================================== */

/**
 * Handles city search form submission and empty input validation
 */
function handleSearch() {
    const query = cityInput.value.trim();

    // Empty Search Input Validation
    if (!query) {
        showValidationMessage("Please enter a city name to search.");
        return;
    }

    fetchWeather(query);
}

/**
 * Core Asynchronous Function: Requests real-time weather from OpenWeather API using Fetch API (AJAX)
 * 
 * @param {string} city - City name string (e.g. "London", "Tokyo")
 */
async function fetchWeather(city) {
    if (isFetching) return;
    isFetching = true;

    currentCity = city;
    showLoading();

    try {
        // Construct API URL with city query, API key, and unit parameters
        const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${currentUnit}`;

        // --- AJAX Fetch Call ---
        const response = await fetch(url);

        // Parse JSON payload
        const data = await response.json();

        // Check response code returned by API
        if (response.ok && data.cod === 200) {
            cachedWeatherData = data;
            clearStatus();
            renderWeatherDashboard(data);
        } else if (data.cod === "404" || response.status === 404) {
            showCityNotFound(city);
        } else if (data.cod === 401 || response.status === 401) {
            showError("Invalid OpenWeather API Key. Please verify your API_KEY setting in script.js.");
        } else {
            showError(data.message ? capitalizeFirst(data.message) : "Unable to retrieve weather data.");
        }
    } catch (error) {
        console.error("AJAX Fetch Error:", error);
        showError("Unable to fetch weather data. Please check your network connection or API key.");
    } finally {
        isFetching = false;
    }
}

/* ==========================================================================
   3. DYNAMIC DOM MANIPULATION & RENDERING
   ========================================================================== */

/**
 * Dynamically updates the HTML DOM with retrieved OpenWeather JSON data.
 * 
 * @param {Object} data - Parsed JSON object from OpenWeather API
 */
function renderWeatherDashboard(data) {
    const tempSymbol = currentUnit === 'metric' ? '°C' : '°F';
    const speedUnit = currentUnit === 'metric' ? 'm/s' : 'mph';

    // Extract weather attributes safely
    const city = data.name;
    const country = data.sys && data.sys.country ? data.sys.country : '';
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const tempMin = Math.round(data.main.temp_min);
    const tempMax = Math.round(data.main.temp_max);

    const condition = data.weather && data.weather[0] ? data.weather[0].description : 'N/A';
    const iconCode = data.weather && data.weather[0] ? data.weather[0].icon : '01d';
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const windKmh = (windSpeed * (currentUnit === 'metric' ? 3.6 : 1.609)).toFixed(1);
    const pressure = data.main.pressure;
    const cloudiness = data.clouds ? data.clouds.all : 0;
    const visibilityKm = data.visibility ? (data.visibility / 1000).toFixed(1) : 'N/A';

    const formattedDate = formatCurrentDate(data.dt, data.timezone);
    const sunriseTime = data.sys ? formatTime(data.sys.sunrise, data.timezone) : 'N/A';
    const sunsetTime = data.sys ? formatTime(data.sys.sunset, data.timezone) : 'N/A';

    weatherDashboard.innerHTML = `
        <!-- Main Hero Weather Card -->
        <div class="weather-hero-card">
            <div class="hero-card-content">
                <div class="location-info">
                    <div class="city-name-wrapper">
                        <h2 class="city-name">${escapeHTML(city)}</h2>
                        ${country ? `<span class="country-badge">${escapeHTML(country)}</span>` : ''}
                    </div>
                    <p class="date-time"><i class="fa-regular fa-calendar-days"></i> ${escapeHTML(formattedDate)}</p>
                </div>

                <div class="main-temp-wrapper">
                    <span class="main-temp">${temp}${tempSymbol}</span>
                    <div class="condition-details">
                        <p class="condition-text">${escapeHTML(capitalizeFirst(condition))}</p>
                        <p class="feels-like">Feels like <strong>${feelsLike}${tempSymbol}</strong></p>
                    </div>
                </div>

                <div class="temp-range-pills">
                    <span class="temp-pill"><i class="fa-solid fa-arrow-down"></i> Min: ${tempMin}${tempSymbol}</span>
                    <span class="temp-pill"><i class="fa-solid fa-arrow-up"></i> Max: ${tempMax}${tempSymbol}</span>
                </div>
            </div>

            <div class="weather-icon-section">
                <div class="weather-icon-bg">
                    <img 
                        src="${iconUrl}" 
                        alt="${escapeHTML(condition)}" 
                        class="weather-icon-img"
                        onerror="this.src='https://openweathermap.org/img/wn/01d@2x.png'"
                    >
                </div>
            </div>
        </div>

        <!-- Weather Metrics Grid -->
        <div class="metrics-grid">
            <!-- Metric 1: Humidity -->
            <div class="metric-card">
                <div class="metric-header">
                    <span class="metric-title">Humidity</span>
                    <i class="fa-solid fa-droplet metric-icon"></i>
                </div>
                <div>
                    <div class="metric-value">${humidity}%</div>
                    <div class="metric-sub">${getHumidityLabel(humidity)}</div>
                    <div class="metric-progress">
                        <div class="metric-progress-bar" style="width: ${humidity}%"></div>
                    </div>
                </div>
            </div>

            <!-- Metric 2: Wind Speed -->
            <div class="metric-card">
                <div class="metric-header">
                    <span class="metric-title">Wind Speed</span>
                    <i class="fa-solid fa-wind metric-icon"></i>
                </div>
                <div>
                    <div class="metric-value">${windSpeed} ${speedUnit}</div>
                    <div class="metric-sub">${windKmh} km/h equivalent</div>
                </div>
            </div>

            <!-- Metric 3: Pressure -->
            <div class="metric-card">
                <div class="metric-header">
                    <span class="metric-title">Atmospheric Pressure</span>
                    <i class="fa-solid fa-gauge-high metric-icon"></i>
                </div>
                <div>
                    <div class="metric-value">${pressure} hPa</div>
                    <div class="metric-sub">${getPressureLabel(pressure)}</div>
                </div>
            </div>

            <!-- Metric 4: Cloudiness -->
            <div class="metric-card">
                <div class="metric-header">
                    <span class="metric-title">Cloud Coverage</span>
                    <i class="fa-solid fa-cloud metric-icon"></i>
                </div>
                <div>
                    <div class="metric-value">${cloudiness}%</div>
                    <div class="metric-sub">${cloudiness > 50 ? 'Overcast conditions' : 'Clear/Partly cloudy'}</div>
                    <div class="metric-progress">
                        <div class="metric-progress-bar" style="width: ${cloudiness}%"></div>
                    </div>
                </div>
            </div>

            <!-- Metric 5: Visibility -->
            <div class="metric-card">
                <div class="metric-header">
                    <span class="metric-title">Visibility</span>
                    <i class="fa-solid fa-eye metric-icon"></i>
                </div>
                <div>
                    <div class="metric-value">${visibilityKm} km</div>
                    <div class="metric-sub">${parseFloat(visibilityKm) >= 10 ? 'Clear view distance' : 'Reduced visibility'}</div>
                </div>
            </div>

            <!-- Metric 6: Sun Schedule -->
            <div class="metric-card">
                <div class="metric-header">
                    <span class="metric-title">Sun Schedule</span>
                    <i class="fa-solid fa-sun metric-icon"></i>
                </div>
                <div>
                    <div class="metric-sub" style="margin-bottom: 0.25rem;">
                        <i class="fa-solid fa-sunrise" style="color: var(--accent-amber);"></i> Sunrise: <strong>${sunriseTime}</strong>
                    </div>
                    <div class="metric-sub">
                        <i class="fa-solid fa-sunset" style="color: var(--accent-purple);"></i> Sunset: <strong>${sunsetTime}</strong>
                    </div>
                </div>
            </div>
        </div>
    `;

    weatherDashboard.classList.remove('hidden');
}

/* ==========================================================================
   4. UI STATE MANAGERS (LOADING, EMPTY, ERROR)
   ========================================================================== */

function showLoading() {
    weatherDashboard.innerHTML = "";
    statusContainer.innerHTML = `
        <div class="spinner-wrapper">
            <div class="spinner"></div>
            <p class="spinner-text">Fetching live weather data from OpenWeather API...</p>
        </div>
    `;
    statusContainer.classList.remove('hidden');
}

function showValidationMessage(message) {
    weatherDashboard.innerHTML = "";
    statusContainer.innerHTML = `
        <div class="status-box">
            <i class="fa-solid fa-circle-exclamation status-icon warning"></i>
            <h3 class="status-title">Input Required</h3>
            <p class="status-desc">${escapeHTML(message)}</p>
        </div>
    `;
    statusContainer.classList.remove('hidden');
}

function showCityNotFound(city) {
    weatherDashboard.innerHTML = "";
    statusContainer.innerHTML = `
        <div class="status-box">
            <i class="fa-solid fa-location-slash status-icon info"></i>
            <h3 class="status-title">City Not Found</h3>
            <p class="status-desc">We couldn't find weather data for "<strong>${escapeHTML(city)}</strong>". Please verify the city spelling.</p>
            <button class="btn btn-primary" onclick="fetchWeather('London')">Reset to Default City</button>
        </div>
    `;
    statusContainer.classList.remove('hidden');
}

function showError(errorMessage) {
    weatherDashboard.innerHTML = "";
    statusContainer.innerHTML = `
        <div class="status-box">
            <i class="fa-solid fa-triangle-exclamation status-icon error"></i>
            <h3 class="status-title">API Connection Error</h3>
            <p class="status-desc">${escapeHTML(errorMessage)}</p>
            <button class="btn btn-primary" onclick="fetchWeather('${currentCity || 'London'}')">Try Again</button>
        </div>
    `;
    statusContainer.classList.remove('hidden');
}

function clearStatus() {
    statusContainer.innerHTML = "";
    statusContainer.classList.add('hidden');
}

/* ==========================================================================
   5. UTILITY & HELPER FUNCTIONS
   ========================================================================== */

function openAboutModal() {
    aboutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAboutModal() {
    aboutModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function formatCurrentDate(unixTimestamp, timezoneOffsetSeconds) {
    const localTimestamp = (unixTimestamp + timezoneOffsetSeconds) * 1000;
    const date = new Date(localTimestamp);
    const options = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' };
    return date.toLocaleDateString('en-US', options);
}

function formatTime(unixTimestamp, timezoneOffsetSeconds) {
    const localTimestamp = (unixTimestamp + timezoneOffsetSeconds) * 1000;
    const date = new Date(localTimestamp);
    const options = { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'UTC' };
    return date.toLocaleTimeString('en-US', options);
}

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getHumidityLabel(h) {
    if (h < 30) return 'Low humidity (Dry air)';
    if (h <= 60) return 'Comfortable humidity level';
    return 'High humidity (Moist air)';
}

function getPressureLabel(p) {
    if (p < 1000) return 'Low pressure (Stormy/Rain)';
    if (p <= 1020) return 'Normal atmospheric pressure';
    return 'High pressure (Fair weather)';
}

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
