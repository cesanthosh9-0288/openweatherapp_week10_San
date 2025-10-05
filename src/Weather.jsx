import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  // States
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temperature, setTemperature] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle city input
  function handleCity(e) {
    setCity(e.target.value);
  }

  // Get weather from API
  function getWeather() {
    if (!city.trim()) {
      alert("Please enter a city name.");
      return;
    }

    setLoading(true);
    axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b3aa1e7291252f54633f66533aafdf4f`)
      .then((res) => {
        const data = res.data;
        setWeather(data.weather[0].main);
        setTemperature((data.main.temp - 273.15).toFixed(1)); // Celsius
        setDescription(data.weather[0].description);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("City not found or API error. Please check your input and try again.");
        setWeather("");
        setTemperature("");
        setDescription("");
        setLoading(false);
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 via-blue-100 to-white flex flex-col items-center justify-center p-6">
      {/* Search Card */}
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">Weather Report</h1>
        <p className="text-gray-600 mb-6">Get the latest weather update for your city</p>

        <div className="flex items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter City"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleCity}
          />
          <button
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
            onClick={getWeather}
          >
            Search
          </button>
        </div>

        {/* Loading indicator */}
        {loading && <p className="text-gray-700 mt-2">Loading weather data...</p>}
      </div>

      {/* Weather Result Card */}
      {weather && temperature && description && (
        <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md mt-8 text-center flex flex-col items-center space-y-4">
          <h2 className="text-3xl font-bold text-blue-600">{weather}</h2>
          <p className="text-4xl font-extrabold text-gray-800">{temperature}°C</p>
          <p className="text-gray-700 capitalize">{description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
