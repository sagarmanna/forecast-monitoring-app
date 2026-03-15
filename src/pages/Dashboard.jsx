import { useEffect, useState } from "react";

import DateFilter from "../components/DateFilter";
import HorizonSlider from "../components/HorizonSlider";
import Chart from "../components/Chart";

import {
  fetchActualData,
  fetchForecastData,
} from "../api/energyApi";

import {
  filterJanuaryWind,
  mergeActualForecast,
} from "../utils/forecastLogic";

function Dashboard() {
  const [actual, setActual] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [chartData, setChartData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [horizon, setHorizon] = useState(4);

  const [start, setStart] = useState(
    "2024-01-01T00:00"
  );
  const [end, setEnd] = useState(
    "2024-01-31T23:30"
  );

  useEffect(() => {
    const loadData = async () => {
      const actualData = await fetchActualData();
      const forecastData =
        await fetchForecastData();

      const windActual =
        filterJanuaryWind(actualData);

      setActual(windActual);
      setForecast(forecastData);

      setLoading(false);
    };

    loadData();
  }, []);

  useEffect(() => {
    const merged = mergeActualForecast(
      actual,
      forecast,
      horizon
    );

    const filtered = merged.filter((d) => {
      const t = new Date(d.time);
      return (
        t >= new Date(start) &&
        t <= new Date(end)
      );
    });

    setChartData(filtered);
  }, [actual, forecast, horizon, start, end]);

  if (loading) {
    return <h2>Loading data...</h2>;
  }

  return (
    <div className="dashboard">
      <DateFilter
        start={start}
        end={end}
        setStart={setStart}
        setEnd={setEnd}
      />

      <HorizonSlider
        horizon={horizon}
        setHorizon={setHorizon}
      />

      <Chart data={chartData} />
    </div>
  );
}

export default Dashboard;