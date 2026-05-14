import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function ForecastChart({
  data,
}) {
  return (
    <LineChart
      width={900}
      height={400}
      data={data}
    >
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <Line dataKey="sales" />
    </LineChart>
  );
}