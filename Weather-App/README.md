# SkyPulse Weather - Dynamic Weather Information Application

> **College Assignment Project**: AJAX & Third-Party API Integration  
> **Technology Stack**: HTML5, CSS3, Vanilla JavaScript (ES6+), Fetch API (AJAX), OpenWeather REST API.

---

## 📌 Project Objective

The primary objective of this project is to construct a modern, responsive, single-page **Weather Information Dashboard** that demonstrates asynchronous web development principles. The application enables users to search for any city globally and view live weather metrics retrieved from the **OpenWeather Third-Party REST API** using **JavaScript Fetch API (AJAX)** **without reloading or refreshing the webpage**.

---

## 🚀 Key Features

* **Real-Time City Weather Search**: Live weather retrieval for any city worldwide without page reload.
* **Dual Event Triggers**: Execute searches seamlessly on **Button Click** or **Enter Key Press**.
* **Comprehensive Weather Metrics**:
  * **City Name & Country Code Flag Badge**
  * **Formatted Date & Time**
  * **Current Temperature & Feels-like Temperature**
  * **Weather Condition Description & Dynamic OpenWeather Icon**
  * **Min / Max Daily Temperature Range**
  * **Humidity Level (%) & Atmospheric Comfort Indicator**
  * **Wind Speed (m/s & km/h)**
  * **Atmospheric Pressure (hPa)**
  * **Cloud Coverage (%)**
  * **Visibility Distance (km)**
  * **Sunrise & Sunset Timings**
* **Temperature Unit Toggle**: Interactive unit switcher between **Celsius (°C)** and **Fahrenheit (°F)**.
* **Initial Weather Load**: Automatically populates real-time weather for a default city (*London*) on application launch.
* **Robust Error Handling**:
  * **Loading State**: Animated spinner during active HTTP requests.
  * **Empty Search Validation**: Prompts user when submitting an empty input (`"Please enter a city name to search."`).
  * **City Not Found (404)**: Displays a friendly notice when an invalid city name is entered (`"City Not Found"`).
  * **API / Network Errors**: Displays clear diagnostic messages if the API key is invalid or network connection fails.
* **Responsive Dark Sky Dashboard**: Modern glassmorphic cards, smooth hover animations, and responsive CSS Grid layout across mobile, tablet, and desktop screens.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure, accessible forms, interactive modal dialogs |
| **CSS3** | Glassmorphism, CSS Custom Variables, Flexbox, CSS Grid, animations |
| **Vanilla JavaScript** | Event handling, state management, dynamic DOM manipulation |
| **Fetch API / AJAX** | Asynchronous HTTP requests (`async/await`) |
| **OpenWeather API** | Third-party RESTful weather data provider |

*(Note: Built strictly using Vanilla Web Technologies without React, Vue, Angular, jQuery, or external JavaScript libraries).*

---

## 🔌 OpenWeather API Key Configuration

The application queries the **OpenWeather Current Weather Data API**:
`https://api.openweathermap.org/data/2.5/weather`

### Pre-Configured Key
A working active API key is pre-configured in `script.js` so the project works out of the box for immediate testing and evaluation.

### How to Get & Configure Your Own Key:
1. Register for a free account at [OpenWeather Sign Up](https://home.openweathermap.org/users/sign_up).
2. Navigate to the **API Keys** tab in your dashboard and copy your generated 32-character key.
3. Open `script.js` in your code editor.
4. Locate the configuration section at the top of the file (lines 10-12):

```javascript
// script.js
const API_KEY = "YOUR_OPENWEATHER_API_KEY_HERE";
```

5. Replace `"f00c38e0279b7bc85480c3fe775d518c"` with your personal key.
6. Save `script.js` and refresh your browser.

---

## 🔄 How AJAX & Fetch API Work in this Project

### Data Flow Diagram

```
[ User Action ]  --->  User enters city name ("Tokyo") & clicks Search
       │
[ JS Event ]     --->  JavaScript intercepts event & prevents page refresh
       │
[ AJAX Request ] --->  fetch("https://api.openweathermap.org/data/2.5/weather?q=Tokyo&appid=KEY&units=metric")
       │
[ REST API ]     --->  OpenWeather Server processes request & returns JSON data
       │
[ JSON Payload ] --->  JavaScript receives JSON object asynchronously
       │
[ DOM Update ]   --->  JS updates weather cards, temperature, icon, & metrics dynamically
```

### Code Explanation for College Viva

1. **Initiating Asynchronous Fetch (`fetch`)**:
   ```javascript
   const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`);
   ```
   The `fetch()` function sends an asynchronous HTTP GET request to the OpenWeather server in the background without blocking the UI thread.

2. **Parsing JSON Response**:
   ```javascript
   const data = await response.json();
   ```
   The HTTP response stream is parsed asynchronously into a native JavaScript object payload.

3. **Dynamic DOM Manipulation**:
   ```javascript
   document.getElementById('weather-dashboard').innerHTML = `
       <h2 class="city-name">${data.name}</h2>
       <span class="main-temp">${Math.round(data.main.temp)}°C</span>
       ...
   `;
   ```
   The DOM elements are programmatically updated using string template literals. The webpage content updates dynamically without reloading scripts or CSS files.

---

## 📂 Project Structure

```
Weather-App/
├── index.html        # Semantic HTML5 markup, search box, main weather dashboard, & modal
├── style.css         # Dark atmospheric CSS3 styling, glassmorphism cards, & grid system
├── script.js         # Fetch API calls, OpenWeather data processing, DOM rendering, & errors
└── README.md         # Comprehensive documentation & assignment evaluation guide
```

---

## 🖥️ How to Run the Web Application

### Method 1: Direct Browser Opening
1. Double-click `index.html` or right-click and select **Open with Browser** (Chrome, Edge, Firefox, Safari).

### Method 2: VS Code Live Server
1. Open the `Weather-App` directory in VS Code.
2. Install the **Live Server** extension.
3. Click **Go Live** at the bottom status bar.

---

## 🎯 Assignment Learning Outcomes

By completing this assignment, the following core web development concepts were demonstrated:
1. **Asynchronous Data Handling**: Utilizing `async/await`, Promises, and the browser-native `fetch()` API.
2. **Third-Party REST API Integration**: Constructing API query strings, managing parameters, and parsing JSON data schemas.
3. **Dynamic UI Rendering**: Modifying DOM structures programmatically in response to live user input.
4. **Defensive Programming**: Validating empty inputs, handling 404 city errors, managing network failures, and providing fallback icons.
5. **Modern Responsive CSS**: Creating fluid grid layouts using CSS Grid, Flexbox, and Media Queries.

---

## 📄 Credits & License

* Data provided by [OpenWeather API](https://openweathermap.org/).
* Icons provided by [FontAwesome](https://fontawesome.com/).
* Created for College Assignment on **AJAX & Third-Party API Integration**.
