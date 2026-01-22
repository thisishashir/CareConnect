import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Card } from "./Card";
import { Button } from "./Button";
import { CheckCircle } from "lucide-react";

export function BookingSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingId = location.state?.bookingId;

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl mb-4">Booking Confirmed!</h1>

        <Card className="mb-6">
          <p className="text-sm text-gray-500">Booking Reference</p>
          <p className="text-2xl font-semibold text-blue-600">
            #{bookingId}
          </p>
        </Card>

        <Button onClick={() => navigate("/")} size="lg">
          Back to Home
        </Button>
      </div>

      <Footer />
    </div>
  );
}
