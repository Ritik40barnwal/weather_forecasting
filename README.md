# 🌦️ Weather Forecast Web App

A simple **Weather Forecast Web Application** built using **HTML, CSS, and JavaScript** that allows users to search weather information by city name and also fetch weather data automatically using **geolocation**.

## 🚀 Features

* 🔍 Search weather by city name
* 📍 Auto-detect current location using browser geolocation
* 🌡️ Display current temperature
* 🕒 Show last updated weather time
* ⏱️ Live clock timer on webpage
* 🔄 Refresh weather page
* 🔠 Dynamic text resizing feature
* ☁️ Weather data fetched using Weather API

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Font Awesome
* WeatherAPI

---

## 📂 Project Structure

```plaintext
Weather-Forecast/
│
├── weather.html
├── weather.css
├── weather.js
└── README.md
```

---



## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com//weather_forecasting.git
```

### 2. Open project folder

```bash
cd weather_forecasting
```

### 3. Run the project

Open `weather.html` in your browser.

---

## 🔑 API Configuration

This project uses **WeatherAPI**.

Replace the API key inside `weather.js`:

```javascript
const API_KEY = "YOUR_API_KEY";
```

Get your API key from:

https://www.weatherapi.com/

---

## 📌 How It Works

1. Allow browser location access.
2. Current location weather loads automatically.
3. Enter a city name and click **Search**.
4. Temperature and weather details appear.
5. Live timer updates every second.

---

## 🧠 Future Improvements

* Add weather icons
* Add dark/light mode
* Add 7-day forecast
* Improve error handling
* Make UI responsive

---

## 🐞 Known Issues

* API key is currently exposed in frontend code
* No validation for empty city input
* Local time appends repeatedly after multiple searches

---

## 👨‍💻 Author

Ritik Kumar

Built while learning JavaScript DOM manipulation, Fetch API, and Geolocation API.

---

⭐ If you like this project, consider giving it a star.
