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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="text-white text-center">
          <div className="text-6xl mb-4 animate-bounce">☁️</div>
          <p className="text-xl">Loading Skyniq...</p>
          <p className="text-sm mt-2">Getting your weather</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-white text-center">
          <div className="text-6xl mb-4">📍</div>
          <p className="text-xl">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-white text-center py-6">
          Skyniq 🌤️
        </h1>
        <CurrentWeather data={weather} />
        <Forecast7Day data={forecast} />
      </div>
    </main>
  );
}
