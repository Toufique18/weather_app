"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import CurrentWeatherHero from "./components/CurrentWeatherHero";
import WeatherDetailsPanel from "./components/WeatherDetailsPanel";
import ForecastStrip from "./components/ForecastStrip";
import { getBackground } from "./lib/getBackground";

export default function Home() {
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);

  const bg = getBackground(weather?.main?.temp || 20);

  return (
    <div
      className={`min-h-screen bg-gradient-to-b ${bg} transition-all duration-700`}
    >
      {/* SEARCH */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex gap-2 justify-center pt-10"
      >
        <input
          id="city"
          className="p-2 rounded-xl text-black"
          placeholder="Search city..."
        />

       <button
  className="bg-white text-black px-4 rounded-xl"
  onClick={async () => {
    const input = document.getElementById("city") as HTMLInputElement;
    const city = input.value.trim();

    if (!city) {
      alert("Please enter a city");
      return;
    }

    try {
      // 🌍 GEO API
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      ).then((res) => res.json());

      if (!geo.results || geo.results.length === 0) {
        alert("City not found");
        return;
      }

      const { latitude, longitude } = geo.results[0];

      // 🌡️ WEATHER
      const w = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`
      ).then((res) => res.json());

      // 📊 FORECAST
      const f = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      ).then((res) => res.json());

      setWeather(w);
      setForecast(f);

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  }}
>
  Search
</button>
      </motion.div>

      {/* WEATHER UI */}
      <AnimatePresence mode="wait">
        {weather?.main && (
          <motion.div
            key={weather.name}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <CurrentWeatherHero weather={weather} />
            <WeatherDetailsPanel weather={weather} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* FORECAST */}
      <AnimatePresence>
        {forecast?.daily && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <ForecastStrip data={forecast} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}