import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function WeatherDetails() {
  const { city } = useParams();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const WEATHER_API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;

  useEffect(() => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`)
      .then(res => res.json())
      .then(data => {
        setWeather(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [city]);

  if (loading) return <p>Loading...</p>;
  if (!weather || weather.cod !== 200) return <p>City not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather in {weather.name}</h1>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Condition: {weather.weather[0].description}</p>

      {/* Free Google Map Embed without API key */}
      <iframe
        title="map"
        width="600"
        height="450"
        style={{ border: 0, marginTop: "20px" }}
        loading="lazy"
        allowFullScreen
        src={`https://www.google.com/maps?q=${encodeURIComponent(city)}&output=embed`}
      ></iframe>
    </div>
  );
}
