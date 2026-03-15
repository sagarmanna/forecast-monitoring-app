# Forecast Monitoring App

## Overview

This project is a **Forecast Monitoring Application** that visualizes the difference between **actual wind power generation** and **forecasted wind power generation** in the United Kingdom.

The application allows users to explore how accurate the forecasts are over time by comparing them with the actual generation data.

The dataset is obtained from the **BMRS (Balancing Mechanism Reporting Service) API provided by Elexon**.

---

# Features

* Compare **Actual vs Forecast Wind Generation**
* Select **Start Time and End Time**
* Adjust **Forecast Horizon (0–48 hours)** using a slider
* Interactive **line chart visualization**
* Responsive UI for **desktop and mobile**
* Data filtering for **January 2024**
* Backend proxy server to handle **CORS restrictions**

---

# Tech Stack

### Frontend

* React
* Vite
* Recharts (for chart visualization)
* Axios

### Backend

* Node.js
* Express
* CORS

### Analysis

* Python
* Jupyter Notebook
* Pandas
* Matplotlib

---

# Project Structure

```
forecast-monitoring-app
│
├── analysis
│   └── wind_analysis.ipynb
│
├── public
│
├── src
│   ├── api
│   │   └── energyApi.js
│   │
│   ├── components
│   │   ├── Chart.jsx
│   │   ├── DateFilter.jsx
│   │   └── HorizonSlider.jsx
│   │
│   ├── pages
│   │   └── Dashboard.jsx
│   │
│   ├── utils
│   │   └── forecastLogic.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── server.js
├── package.json
└── README.md
```

---

# Data Sources

Actual wind generation data:

https://bmrs.elexon.co.uk/api/v1/datasets/FUELHH/stream

Forecast wind generation data:

https://bmrs.elexon.co.uk/api/v1/datasets/WINDFOR/stream

Only records with:

```
fuelType = WIND
```

are considered.

---

# How Forecast Horizon Works

The **forecast horizon** determines how early the forecast was published relative to the target time.

For example:

```
Target time: 18:00
Forecast horizon: 4 hours
```

The application selects the **latest forecast published before 14:00**.

This allows users to analyze how forecast accuracy changes depending on how far ahead the forecast was made.

---

# Running the Application

## 1. Install dependencies

```
npm install
```

---

## 2. Start backend server

```
node server.js
```

Server will run at:

```
http://localhost:5000
```

---

## 3. Start frontend

```
npm run dev
```

Open:

```
http://localhost:5173
```

---

# Deployment

The application can be deployed using:

* Vercel
* Netlify
* Heroku

Frontend and backend may be deployed separately.

Example deployment:

```
https://forecast-monitoring-app.vercel.app
```

---

# Analysis Notebook

The analysis notebook is located at:

```
analysis/wind_analysis.ipynb
```

The notebook explores:

* Forecast error statistics
* Mean absolute error
* Median error
* p99 error
* Error vs forecast horizon
* Wind generation variability

It also includes a recommendation on how much wind generation can be **reliably expected to meet electricity demand**.

---

# CORS Handling

The BMRS API does not allow browser requests directly due to **CORS restrictions**.

A small **Node.js proxy server (`server.js`)** is used to fetch data from the API and serve it to the React application.

---

# Demo

Demo video (unlisted):

```
<YouTube video link>
```

Live application:

```
<Vercel deployment link>
```

Repository:

```
<GitHub repo link>
```

---

# Author

Saikat Manna

LinkedIn <Your LinkedIn URL>

Wellfound <Your Wellfound URL>

Resume <Resume link>
