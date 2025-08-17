// src/components/practice.tsx
import { useState, useEffect } from "react";
import fetchWeather from "../services/index";

function Hello() {
  const [city, setCity] = useState(""); // for input box
  const [weather, setWeather] = useState<any>(null); // for weather data
  const [loading, setLoading] = useState(false); // loading state
  const [error, setError] = useState(""); // error message

  // Load default weather on component mount
  useEffect(() => {
    const loadWeather = async () => {
      try {
        setLoading(true);
        const defaultCity = "New York";
        setCity(defaultCity);
        const data = await fetchWeather(defaultCity);
        setWeather(data);
        setError("");
      } catch (err) {
        setError("Failed to fetch weather");
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
  }, []);

  // Handle manual city search
  const handleClick = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      const data = await fetchWeather(city);
      setWeather(data);
      setError("");
    } catch (err) {
      setWeather(null);
      setError("City not found or API error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🌤️ Weather Viewer</h1>

      <input
        type="text"
        value={city}
        placeholder="Enter city name"
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />

      <button
        onClick={handleClick}
        style={{
          marginLeft: "10px",
          padding: "8px 16px",
          fontSize: "16px",
        }}
      >
        Get Weather
      </button>

      {loading && <p>Loading weather...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && weather.main && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.name}</h2>
          <p>🌡️ Temperature: {weather.main.temp}°C</p>
          <p>☁️ Condition: {weather.weather[0].description}</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default Hello;
