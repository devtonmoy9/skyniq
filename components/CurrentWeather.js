"use client";
import { motion } from "framer-motion";

export default function CurrentWeather({ data, unit }) {
  if (!data || !data.main) return null;

  const convertTemp = (temp) => {
    if (unit === "fahrenheit") return (temp * 9) / 5 + 32;
    return temp;
  };

  const getWeatherAnimation = (condition) => {
    const animations = {
      Clear: "☀️ animate-spin-slow",
      Clouds: "☁️ animate-float",
      Rain: "🌧️ animate-rain",
      Thunderstorm: "⛈️ animate-shake",
      Drizzle: "🌦️ animate-float",
      Snow: "❄️ animate-spin-slow",
    };
    return animations[condition] || "🌡️ animate-pulse";
  };

  const weatherMain = data.weather?.[0]?.main || "Clear";
  const weatherIcon = getWeatherAnimation(weatherMain).split(" ")[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 mb-4 border border-white/20 shadow-2xl"
    >
      {/* Animated Weather Icon */}
      <div className="absolute top-0 right-0 text-9xl opacity-10 pointer-events-none">
        {weatherIcon}
      </div>

      <div className="text-center relative">
        <div
          className={`text-8xl mb-4 ${getWeatherAnimation(weatherMain).split(" ")[1] || ""}`}
        >
          {weatherIcon}
        </div>

        <div className="flex items-baseline justify-center gap-2">
          <h2 className="text-7xl font-black text-white tracking-tighter">
            {Math.round(convertTemp(data.main.temp))}°
          </h2>
          <span className="text-white/50 text-xl">
            {unit === "celsius" ? "C" : "F"}
          </span>
        </div>

        <p className="text-white/80 text-xl mt-2 capitalize font-light">
          {data.weather?.[0]?.description}
        </p>

        <p className="text-white/40 text-sm mt-1">
          Feels like {Math.round(convertTemp(data.main.feels_like))}°
          {unit === "celsius" ? "C" : "F"}
        </p>

        {/* Location */}
        <div className="mt-4 flex items-center justify-center gap-2 text-white/60 text-sm">
          <span>📍</span>
          <span>Auto-detected location</span>
        </div>
      </div>
    </motion.div>
  );
}
