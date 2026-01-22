import db from "../config/db.js";

export const createBooking = async (req, res) => {
  const { caregiverId, startDate, duration, totalAmount } = req.body;

  const [result] = await db.query(
    `INSERT INTO bookings 
     (caregiverId, startDate, duration, totalAmount)
     VALUES (?, ?, ?, ?)`,
    [caregiverId, startDate, duration, totalAmount]
  );

  res.status(201).json({
    message: "Booking confirmed",
    bookingId: result.insertId
  });
};
