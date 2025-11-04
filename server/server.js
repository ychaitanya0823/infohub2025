import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
const PORT = 3001;

// Enable CORS for frontend
app.use(cors());
app.use(express.json());

// ----------------- WEATHER -----------------
const WEATHER_API_KEY = "827be5489829f434a9df596cc3926de0"; // your OpenWeatherMap API key

app.get("/api/weather", async (req, res) => {
  try {
    const { q, lat, lon } = req.query;
    let url = `https://api.openweathermap.org/data/2.5/weather?appid=${WEATHER_API_KEY}&units=metric`;

    if (q) url += `&q=${q}`;
    else if (lat && lon) url += `&lat=${lat}&lon=${lon}`;
    else return res.json({ error: "City or coordinates required" });

    const response = await axios.get(url);
    const data = response.data;

    res.json({
      city: data.name,
      temp_c: data.main.temp,
      feels_like_c: data.main.feels_like,
      description: data.weather[0].description,
    });
  } catch (err) {
    res.json({ error: "Could not fetch weather." });
  }
});

// ----------------- QUOTE (Optional, frontend handles) -----------------
app.get("/api/quote", async (req, res) => {
  try {
    const response = await axios.get("https://api.quotable.io/random");
    const data = response.data;
    res.json({ quote: { text: data.content, author: data.author } });
  } catch {
    res.json({ quote: { text: "Failed to fetch quote. Try again!", author: "" } });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
