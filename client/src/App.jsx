import React, { useState, useEffect } from "react";
import QuoteGenerator from "./components/QuoteGenerator";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import "./index.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app-container dark" : "app-container"}>
      <h1>🌐 InfoHub</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="modules">
        <div className="module-box">
          <QuoteGenerator />
        </div>
        <div className="module-box">
          <WeatherModule />
        </div>
        <div className="module-box">
          <CurrencyConverter />
        </div>
      </div>
    </div>
  );
}
