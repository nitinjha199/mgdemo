import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ChartSection({ data }) {
  const chartData = [
    { month: "Jan", value: data.Total_No_of_Workers },
    { month: "Feb", value: data.Total_No_of_Workers - 1000 },
    { month: "Mar", value: data.Total_No_of_Workers + 2000 },
  ];

  return (
    <div className="bg-white p-4 shadow rounded">
      <h3 className="text-lg font-bold mb-3">Monthly Performance Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
