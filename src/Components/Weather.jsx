import React, { useState } from "react";
import axios from "axios";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

const Weather = () => {
  const [location, setLocation] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  let LOCATION_KEY = "143e6b467ad19c1adfd1ef2f340723da";

  const fetchWeather = () => {
    setError("");
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${LOCATION_KEY}`
      )
      .then((response) => {
        setWeatherData(response.data);
      })
      .catch(() => {
        setError("⚠️ Could not fetch weather. Please check city name.");
        setWeatherData(null);
      });
  };

  // Map weather condition to custom icons
  const getWeatherIcon = (main) => {
    switch (main.toLowerCase()) {
      case "clear":
        return <WiDaySunny className="text-yellow-400 text-8xl mx-auto" />;
      case "clouds":
        return <WiCloud className="text-gray-400 text-8xl mx-auto" />;
      case "rain":
        return <WiRain className="text-blue-400 text-8xl mx-auto" />;
      case "thunderstorm":
        return <WiThunderstorm className="text-purple-600 text-8xl mx-auto" />;
      case "snow":
        return <WiSnow className="text-blue-200 text-8xl mx-auto" />;
      case "mist":
      case "fog":
        return <WiFog className="text-gray-300 text-8xl mx-auto" />;
      default:
        return <WiCloud className="text-gray-400 text-8xl mx-auto" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-700 to-indigo-900 text-white flex flex-col items-center p-6">
      {/* Header */}
      <h1 className="text-4xl font-extrabold text-center mt-6 tracking-wide">
        🌦 Weather App
      </h1>
      <p className="text-center mt-2 text-white/80">
        Built by <span className="font-bold">NovaBright_Tech</span>
      </p>

      {/* Input Section */}
      <div className="max-w-md w-full mt-8 p-6 bg-white/10 backdrop-blur-md shadow-lg rounded-2xl">
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          type="text"
          placeholder="Enter city name..."
          className="w-full p-3 rounded-lg text-black focus:outline-none border border-gray-300"
        />
        <button
          onClick={fetchWeather}
          type="submit"
          className="mt-4 cursor-pointer w-full bg-gradient-to-r from-blue-400 to-blue-600 text-white p-3 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform"
        >
          Get Weather
        </button>

        {/* Error Message */}
        {error && (
          <p className="mt-4 text-red-400 text-center font-medium">{error}</p>
        )}
      </div>

      {/* Weather Display */}
      {weatherData && (
        <div className="max-w-md w-full mt-10 p-8 bg-white/10 backdrop-blur-md shadow-lg rounded-3xl text-center">
          {/* Big Weather Icon */}
          {getWeatherIcon(weatherData.weather[0].main)}

          {/* City & Weather */}
          <h2 className="text-3xl font-bold mt-4">{weatherData.name}</h2>
          <p className="text-lg capitalize text-gray-200">
            {weatherData.weather[0].description}
          </p>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-4 mt-6 text-left">
            <p className="text-lg">🌡 Temp: {weatherData.main.temp} °C</p>
            <p className="text-lg">💧 Humidity: {weatherData.main.humidity}%</p>
            <p className="text-lg">🌬 Wind: {weatherData.wind.speed} m/s</p>
            <p className="text-lg">📈 Feels Like: {weatherData.main.feels_like} °C</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
