import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

const ACTUAL_API =
  "https://bmrs.elexon.co.uk/api/v1/datasets/FUELHH/stream";

const FORECAST_API =
  "https://bmrs.elexon.co.uk/api/v1/datasets/WINDFOR/stream";

app.get("/api/actual", async (req, res) => {
  try {

    const response = await axios.get(ACTUAL_API);

    res.json(response.data);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Failed to fetch actual data",
    });

  }
});

app.get("/api/forecast", async (req, res) => {
  try {

    const response = await axios.get(FORECAST_API);

    res.json(response.data);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Failed to fetch forecast data",
    });

  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});