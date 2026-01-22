import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Card } from "./Card";
import { Button } from "./Button";

/* API helper */
const API_BASE = "http://localhost:5000/api";
async function api<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error("API error");
  return res.json();
}

export function BookingSummary() {
  const navigate = useNavigate();
  const location = useLocation();
  const caregiver = location.state?.caregiver;

  if (!caregiver) {
    return <div className="p-10">No caregiver selected</div>;
  }

  const duration = 7; // days (demo)
  const totalAmount = caregiver.pricePerDay
    ? caregiver.pricePerDay * duration
    : 1500 * duration;

  const confirmBooking = async () => {
    const result = await api<{ bookingId: number }>("/bookings", {
      method: "POST",
      body: JSON.stringify({
        caregiverId: caregiver.id,
        startDate: new Date().toISOString().split("T")[0],
        duration,
        totalAmount,
      }),
    });

    navigate("/booking-success", {
      state: { bookingId: result.bookingId },
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <Card className="mb-6">
          <h1 className="text-2xl mb-4">Booking Summary</h1>

          <p><strong>Caregiver:</strong> {caregiver.name}</p>
          <p><strong>Duration:</strong> {duration} days</p>
          <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
        </Card>

        <Button fullWidth size="lg" onClick={confirmBooking}>
          Confirm Booking
        </Button>
      </div>

      <Footer />
    </div>
  );
}
