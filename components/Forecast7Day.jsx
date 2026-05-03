"use client";
import { motion } from "framer-motion";

export default function Forecast7Day({ data }) {
  if (!data || !data.list) return null;

  // Get one forecast per day (around noon)
  const dailyForecasts = data.list
    .filter((item, index) => {
      return item.dt_txt.includes("12:00:00");
    })
    .slice(0, 7);

  const getWeatherIcon = (condition) => {
    const iconMap = {
      Clear: "☀️",
      Clouds: "☁️",
      Rain: "🌧️",
      Drizzle: "🌦️",
      Thunderstorm: "⛈️",
    };
    return iconMap[condition] || "🌡️";
  };

  const getDayName = (dateStr) => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const date = new Date(dateStr);
    return days[date.getDay()];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-xl"
    >
      <h3 className="text-white text-xl font-semibold mb-4">7-Day Forecast</h3>

      <div className="space-y-3">
        {dailyForecasts.map((day, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition"
          >
            <div className="w-16">
              <p className="text-white font-semibold">
                {getDayName(day.dt_txt)}
              </p>
            </div>

            <div className="text-2xl">
              {getWeatherIcon(day.weather?.[0]?.main)}
            </div>

            <div className="flex-1 text-center">
              <div className="flex justify-center gap-2">
                <span className="text-white font-bold">
                  {Math.round(day.main.temp_max)}°
                </span>
                <span className="text-white/50">
                  {Math.round(day.main.temp_min)}°
                </span>
              </div>
            </div>

            <div className="w-16 text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-blue-300">🌧️</span>
                <span className="text-white text-sm">
                  {day.pop ? Math.round(day.pop * 100) : 0}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
