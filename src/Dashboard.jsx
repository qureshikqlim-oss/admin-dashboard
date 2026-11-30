import DataTable from "./DataTable";
import SalesChart from "./SalesChart";
import StatCard from "./StatCard";
import UsersChart from "./UserChart";

function Dashboard({ searchQuery, compactTable }) {
  return (
    <div className="dashboard">
      <h2>Overview</h2>
      <div className="cards">
        <StatCard
          title="Total Sales"
          value="$45,000"
          growth="+12% from last month"
        />
        <StatCard
          title="Total Users"
          value="1,250"
          growth="+8% from last month"
        />
        <StatCard
          title="Total Orders"
          value="850"
          growth="+15% from last month"
        />
        <StatCard
          title="Revenue"
          value="$75,000"
          growth="+10% from last month"
        />
      </div>
      <SalesChart />
      <UsersChart />
      <DataTable searchQuery={searchQuery} compactTable={compactTable} />
    </div>
  );
}

export default Dashboard;