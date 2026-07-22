const BookingTable = () => {
  const bookings = [
    {
      id: 1,
      customer: "Rahul",
      service: "Wiring",
      status: "Completed",
    },
    {
      id: 2,
      customer: "Priya",
      service: "Repair",
      status: "Pending",
    },
    {
      id: 3,
      customer: "Amit",
      service: "Installation",
      status: "Assigned",
    },
  ];

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <h3>Recent Bookings</h3>

      <table width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Service</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.customer}</td>
              <td>{b.service}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingTable;