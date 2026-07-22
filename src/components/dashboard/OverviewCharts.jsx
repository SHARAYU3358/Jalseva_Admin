import BookingChart from "../charts/BookingChart";
// import RevenueChart from "../charts/RevenueChart";

const OverviewCharts = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginTop: "30px",
      }}
    >
      <BookingChart />
      {/* <RevenueChart /> */}
    </div>
  );
};

export default OverviewCharts;