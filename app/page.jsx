"use client";
import { useState, useEffect } from "react";
import { useGeolocation } from "@/hooks/useGeolocation";
import CurrentWeather from "@/components/CurrentWeather";
import Forecast7Day from "@/components/Forecast7Day";

export default function Home() {
  const { location, error, loading: locationLoading } = useGeolocation();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState("celsius");

  useEffect(() => {
    if (location) {
      fetch(`/api/weather?lat=${location.lat}&lon=${location.lon}`)
        .then((res) => res.json())
        .then((data) => {
          setWeather(data.current);
          setForecast(data.forecast);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error:", err);
          setLoading(false);
        });
    }
  }, [location]);

  if (locationLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
        <div className="text-white text-center">
          <div className="relative">
            <div className="text-8xl mb-4 animate-bounce">🌤️</div>
            <div className="absolute inset-0 text-8xl mb-4 animate-ping opacity-50">
              🌤️
            </div>
          </div>
          <p className="text-2xl font-bold mt-4 animate-pulse">Skyniq</p>
          <p className="text-sm mt-2 opacity-80">Fetching your weather...</p>
          <div className="mt-4 flex justify-center gap-1">
            <div
              className="w-2 h-2 bg-white rounded-full animate-bounce"
              style={{ animationDelay: "0s" }}
            ></div>
            <div
              className="w-2 h-2 bg-white rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
            <div
              className="w-2 h-2 bg-white rounded-full animate-bounce"
              style={{ animationDelay: "0.4s" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-white text-center max-w-md mx-4 border border-white/20 shadow-2xl">
          <div className="text-7xl mb-4 animate-float">📍</div>
          <p className="text-xl font-semibold">{error}</p>
          <p className="text-sm mt-2 opacity-80">
            Please enable location access
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Try Again 🔄
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
      <div className="max-w-md mx-auto">
        {/* Header with unit toggle */}
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center gap-2">
            <div className="text-4xl animate-float">🌤️</div>
            <h1 className="text-3xl font-bold text-white tracking-tighter">
              Skyniq
            </h1>
          </div>

          {/* Unit Toggle */}
          <div className="bg-white/10 backdrop-blur-lg rounded-full p-1 border border-white/20">
            <button
              onClick={() => setUnit("celsius")}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                unit === "celsius"
                  ? "bg-white text-purple-600 shadow-lg"
                  : "text-white/70 hover:text-white"
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit("fahrenheit")}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                unit === "fahrenheit"
                  ? "bg-white text-purple-600 shadow-lg"
                  : "text-white/70 hover:text-white"
              }`}
            >
              °F
            </button>
          </div>
        </div>

        <CurrentWeather data={weather} unit={unit} />
        <Forecast7Day data={forecast} unit={unit} />

        {/* Footer */}
        <div className="text-center mt-6 pb-4">
          <p className="text-white/40 text-xs">Powered by OpenWeatherMap API</p>
        </div>
      </div>
    </main>
  );
}
