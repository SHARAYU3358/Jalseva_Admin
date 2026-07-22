// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   Tooltip,
// } from "recharts";

// const data = [
//   { month: "Jan", revenue: 5000 },
//   { month: "Feb", revenue: 7000 },
//   { month: "Mar", revenue: 9000 },
//   { month: "Apr", revenue: 12000 },
// ];

// const RevenueChart = () => {
//   return (
//     <div
//       style={{
//         background: "#fff",
//         padding: "20px",
//         borderRadius: "12px",
//       }}
//     >
//       <h3>Revenue</h3>

//       <ResponsiveContainer width="100%" height={280}>
//         <BarChart data={data}>
//           <XAxis dataKey="month" />

//           <Tooltip />

//           <Bar
//             dataKey="revenue"
//             fill="#2563eb"
//           />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default RevenueChart;