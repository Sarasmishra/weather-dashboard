import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (city.trim() !== "") {
      navigate(`/weather/${city}`);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather Dashboard</h1>
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "5px" }}
      />
      <button onClick={handleSearch} style={{ marginLeft: "10px", padding: "5px" }}>
        Search
      </button>
    </div>
  );
}
