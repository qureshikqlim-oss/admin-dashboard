import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const usersData = [
  { month: "Jan", users: 100 },
  { month: "Feb", users: 200 },
  { month: "Mar", users: 150 },
  { month: "Apr", users: 300 },
  { month: "May", users: 400 },
  { month: "Jun", users: 500 },
];

function UsersChart() {
  return (
    <div className="chart">
      <h3>Monthly Users</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={usersData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="users"
            stroke="#16a34a"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default UsersChart;