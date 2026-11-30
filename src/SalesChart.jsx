import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 4000 },
  { month: "Feb", sales: 6000 },
  { month: "Mar", sales: 5000 },
  { month: "Apr", sales: 8000 },
  { month: "May", sales: 7000 },
  { month: "Jun", sales: 10000 },
];

function SalesChart() {
  return (
    <div className="chart">
      <h3>Monthly Sales</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={salesData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;