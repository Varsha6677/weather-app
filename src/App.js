import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "f05ba29a262f9b9912d1d7b23c0e5ab7";

 const getWeather = async () => {
  if (city.trim() === "") return;

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    if (data.cod === 200) {
      setWeather(data);
    } else {
      alert("City not found. Try again!");
      setWeather(null);
    }
  } catch (error) {
    alert("Something went wrong. Check your internet or API key.");
  }
};


  return (
    <div className="container">
      <h1>Weather App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {weather && weather.main && (
        <div className="card">
          <h2>{weather.name}</h2>
          <p>🌡 Temperature: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>⛅ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
