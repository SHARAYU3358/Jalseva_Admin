import StatCard from "../cards/StatCard";

const StatsGrid = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px",
      }}
    >
      <StatCard title="Total Bookings" value="250" />
      <StatCard title="Customers" value="1200" />
      <StatCard title="Electricians" value="85" />
      <StatCard title="Revenue" value="₹75,000" />
    </div>
  );
};

export default StatsGrid;