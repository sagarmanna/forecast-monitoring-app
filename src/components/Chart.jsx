import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Chart({ data }) {
  if (!data || data.length === 0) {
    return <h3>No data available</h3>;
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />

        <Line
          type="monotone"
          dataKey="actual"
          stroke="#1976d2"
        />

        <Line
          type="monotone"
          dataKey="forecast"
          stroke="#2e7d32"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default Chart;