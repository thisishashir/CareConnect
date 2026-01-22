import db from "../config/db.js";

export const dashboardStats = async (req, res) => {
  const [[{ totalCaregivers }]] = await db.query(
    "SELECT COUNT(*) AS totalCaregivers FROM caregivers"
  );

  const [[{ totalBookings }]] = await db.query(
    "SELECT COUNT(*) AS totalBookings FROM bookings"
  );

  res.json({
    totalCaregivers,
    totalBookings,
    revenue: "₹8.2L"
  });
};
