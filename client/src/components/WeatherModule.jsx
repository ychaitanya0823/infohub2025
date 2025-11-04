import React, { useState, useEffect } from "react";

export default function WeatherModule() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (queryCity) => {
    if (!queryCity) return;
    try {
      const res = await fetch(`http://localhost:3001/api/weather?q=${queryCity}`);
      const data = await res.json();
      if (data.error) setWeather({ error: data.error });
      else setWeather(data);
    } catch (err) {
      setWeather({ error: "Could not fetch weather." });
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `http://localhost:3001/api/weather?lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          setWeather(data);
        } catch {
          setWeather({ error: "Could not fetch weather." });
        }
      });
    }
  }, []);

  return (
    <div className="module-box">
      <h2>🌤 Weather</h2>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={() => fetchWeather(city)}>Check</button>

      {weather && weather.error && <p>{weather.error}</p>}

      {weather && !weather.error && (
        <>
          <p>City: {weather.city}</p>
          <p>Temp: {weather.temp_c}°C</p>
          <p>Condition: {weather.description}</p>
          <p>Feels like: {weather.feels_like_c}°C</p>
        </>
      )}
    </div>
  );
}
