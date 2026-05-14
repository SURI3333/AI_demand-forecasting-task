import { useState } from "react";
import axios from "../api/axios";

export default function Forecast() {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const getForecast = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/forecast/predict")

      setForecast(res.data.predictions || []);
    } catch (error) {
      console.error(error);
      alert("Forecast failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Forecast</h1>

      <button onClick={getForecast}>
        Predict
      </button>

      {loading && <p>Loading...</p>}

      <ul>
        {forecast.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}