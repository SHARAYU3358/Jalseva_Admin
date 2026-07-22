const RecentActivity = () => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "25px",
      }}
    >
      <h3>Recent Activity</h3>

      <ul>
        <li>New booking received</li>
        <li>Electrician accepted booking</li>
        <li>Payment completed</li>
        <li>Customer left review</li>
      </ul>
    </div>
  );
};

export default RecentActivity;