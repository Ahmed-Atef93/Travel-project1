import React, { useState } from 'react'
import axios from 'axios'
export default function Weather() {
    const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY ="1e2073a476f501d4d3341301f6368cf5"; 

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(response.data);
      setError("");
    } catch {
      setError("City not found. Try again.");
      setWeather(null);
    }
  };

  return (
    
    <div className="container my-5 text-center">
      <h2>Weather Page</h2>
      <p>Check the current weather of your favorite destinations.</p>
       <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          width: "250px",
          marginRight: "10px",
        }}
      />
      <button
        onClick={getWeather}
        style={{
          padding: "10px 20px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Search
      </button>

      {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "30px" }}>
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p> Temperature: {weather.main.temp}°C</p>
          <p> Wind: {weather.wind.speed} m/s</p>
          <p> Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
      
    
  )
}
