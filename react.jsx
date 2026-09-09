import React, { useState } from "react";
import "./App.css";

function App() {
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [probability, setProbability] = useState(null);

  const calculateProbability = () => {
    const temp = Number(temperature);
    const hum = Number(humidity);
    const rain = Number(rainfall);

    // Simple rule-based calculation
    let score = 0;

    if (hum >= 70) score += 40;
    else if (hum >= 50) score += 25;

    if (rain >= 50) score += 40;
    else if (rain >= 20) score += 25;

    if (temp >= 20 && temp <= 30) score += 20;
    else if (temp > 30) score += 10;

    setProbability(Math.min(score, 100));
  };

  return (
    <div className="container">
      <div className="card">
        <h1>💧 Water Probability</h1>
        <p>Enter the weather details to estimate water probability.</p>

        <label>Temperature (°C)</label>
        <input
          type="number"
          placeholder="Enter temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />

        <label>Humidity (%)</label>
        <input
          type="number"
          placeholder="Enter humidity"
          value={humidity}
          onChange={(e) => setHumidity(e.target.value)}
        />

        <label>Rainfall (mm)</label>
        <input
          type="number"
          placeholder="Enter rainfall"
          value={rainfall}
          onChange={(e) => setRainfall(e.target.value)}
        />

        <button onClick={calculateProbability}>
          Calculate Probability
        </button>

        {probability !== null && (
          <div className="result">
            <h2>{probability}%</h2>

            {probability >= 70 ? (
              <p>🌧️ High probability of water availability</p>
            ) : probability >= 40 ? (
              <p>⛅ Moderate probability of water availability</p>
            ) : (
              <p>☀️ Low probability of water availability</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
