import StatsGrid from "../../components/dashboard/StatsGrid";
import OverviewCharts from "../../components/dashboard/OverviewCharts";
import BookingTable from "../../components/tables/BookingTable";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentActivity from "../../components/dashboard/RecentActivity";

const Dashboard = () => {
  return (
    <div style={{ padding: "25px" }}>
      <h1 style={{ marginBottom: "25px" }}>Dashboard</h1>

      <StatsGrid />

      <OverviewCharts />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <BookingTable />
        <QuickActions />
      </div>

      <RecentActivity />
    </div>
  );
};

export default Dashboard;