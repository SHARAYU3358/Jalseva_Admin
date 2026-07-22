import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", bookings: 15 },
  { day: "Tue", bookings: 20 },
  { day: "Wed", bookings: 12 },
  { day: "Thu", bookings: 25 },
  { day: "Fri", bookings: 18 },
  { day: "Sat", bookings: 30 },
];

const BookingChart = () => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <h3>Weekly Bookings</h3>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            dataKey="bookings"
            stroke="#1E3A8A"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BookingChart;