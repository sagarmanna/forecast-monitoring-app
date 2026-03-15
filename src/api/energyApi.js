import axios from "axios";

const API = "http://localhost:5000/api";

export const fetchActualData = async () => {
  const res = await axios.get(`${API}/actual`);
  return res.data.data || [];
};

export const fetchForecastData = async () => {
  const res = await axios.get(`${API}/forecast`);
  return res.data.data || [];
};