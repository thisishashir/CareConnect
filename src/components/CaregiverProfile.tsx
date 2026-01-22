import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./Button";
import { Card } from "./Card";
import {
  Star,
  BadgeCheck,
  Award,
  Languages,
  Calendar,
  MapPin,
} from "lucide-react";
import { ImageWithFallback } from "./ui/ImageWithFallback";

/* -------------------- API HELPER -------------------- */
const API_BASE = "http://localhost:5000/api";

async function api<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error("API error");
  return res.json();
}
/* --------------------------------------------------- */

interface Caregiver {
  id: number;
  name: string;
  qualification: string;
  experience: number;
  languages: string;
  specializations: string;
  bio: string;
  availability: string;
  rating: number;
  verified?: boolean;
  photo?: string;
}

export function CaregiverProfile() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [caregiver, setCaregiver] = useState<Caregiver | null>(null);
  const [loading, setLoading] = useState(true);

  /* -------------------- FETCH PROFILE -------------------- */
  useEffect(() => {
    api<Caregiver>(`/caregivers/${id}`)
      .then(setCaregiver)
      .finally(() => setLoading(false));
  }, [id]);
  /* ------------------------------------------------------- */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading caregiver profile…</p>
      </div>
    );
  }

  if (!caregiver) {
    return <div className="p-10">Caregiver not found</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <Card>
              <div className="flex gap-6">
                <div className="relative">
                  <ImageWithFallback
                    src={caregiver.photo || "https://via.placeholder.com/150"}
                    alt={caregiver.name}
                    className="w-32 h-32 rounded-2xl object-cover"
                  />
                  {caregiver.verified && (
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                      <BadgeCheck className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h1 className="text-3xl mb-1">{caregiver.name}</h1>
                  <p className="text-lg text-gray-500">
                    {caregiver.qualification}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{caregiver.rating}</span>
                  </div>

                  <div className="flex gap-4 mt-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {caregiver.experience} years experience
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      India
                    </div>
                  </div>

                  <span
                    className={`inline-block mt-4 px-3 py-1 text-sm rounded-full ${
                      caregiver.availability === "Available"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {caregiver.availability}
                  </span>
                </div>
              </div>
            </Card>

            {/* About */}
            <Card>
              <h3 className="mb-2">About</h3>
              <p className="text-gray-600 leading-relaxed">
                {caregiver.bio}
              </p>
            </Card>

            {/* Specializations */}
            <Card>
              <h3 className="mb-2">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                {caregiver.specializations.split(",").map((spec, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm"
                  >
                    {spec.trim()}
                  </span>
                ))}
              </div>
            </Card>

            {/* Languages */}
            <Card>
              <div className="flex gap-2 items-start">
                <Languages className="w-5 h-5 text-blue-500 mt-1" />
                <div>
                  <h3>Languages</h3>
                  <p className="text-gray-600">{caregiver.languages}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Card */}
          <div>
            <Card>
              <h3 className="mb-4">Book This Caregiver</h3>
              <Button
                fullWidth
                onClick={() =>
                  navigate("/booking-summary", { state: { caregiver } })
                }
              >
                Continue to Booking
              </Button>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
