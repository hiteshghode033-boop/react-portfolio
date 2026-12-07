
import { useState, useEffect } from "react";
import "./Weather.css";

function Weather() {
  const [city, setCity] = useState("Nagpur");
  const [searchCity, setSearchCity] = useState("Nagpur");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError("");
        setWeather(null);

        // Add your Weatherbit API Key here
      const API_KEY = import.meta.env.VITE_WEATHERBIT_API_KEY;

        const response = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${encodeURIComponent(searchCity)}&key=${API_KEY}`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (!response.ok || !data.data?.length) {
          throw new Error(data.error || "City not found");
        }

        setWeather(data.data[0]);

      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      controller.abort();
    };

  }, [searchCity]);

  const handleSearch = () => {
    if (city.trim() === "") {
      setError("Please enter city name");
      setWeather(null);
      return;
    }

    setSearchCity(city.trim());
  };

  return (
    <div className="weather-container">
      <h1>Weather Dashboard</h1>
      <p className="subtitle">Check Current Weather</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p className="loading">Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="weather-info">
          <h2>{weather.city_name}</h2>
          <h1>{weather.temp} °C</h1>
          <h3>{weather.weather.description}</h3>

          <div className="weather-details">
            <div className="detail-card">
              <h4>Humidity</h4>
              <p>{weather.rh}%</p>
            </div>

            <div className="detail-card">
              <h4>Wind Speed</h4>
              <p>{weather.wind_spd} m/s</p>
            </div>

            <div className="detail-card">
              <h4>Feels Like</h4>
              <p>{weather.app_temp} °C</p>
            </div>

            <div className="detail-card">
              <h4>Pressure</h4>
              <p>{weather.pres} mb</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;

