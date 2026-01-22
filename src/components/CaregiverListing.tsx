import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Card } from "./Card";
import { Star, BadgeCheck, Filter, X } from "lucide-react";
import { ImageWithFallback } from "./ui/ImageWithFallback";

/* -------------------- API HELPER (local) -------------------- */
const API_BASE = "http://localhost:5000/api";

async function api<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error("API error");
  return res.json();
}
/* ------------------------------------------------------------ */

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

export function CaregiverListing() {
  const navigate = useNavigate();
  const location = useLocation();

  const [caregivers, setCaregivers] = useState<Caregiver[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    experience: "all",
    availability: "all",
  });

  /* -------------------- FETCH CAREGIVERS -------------------- */
  useEffect(() => {
    api<Caregiver[]>("/caregivers")
      .then(setCaregivers)
      .finally(() => setLoading(false));
  }, []);
  /* ---------------------------------------------------------- */

  const filteredCaregivers = caregivers.filter((c) => {
    if (filters.experience !== "all" && c.experience < Number(filters.experience)) {
      return false;
    }
    if (filters.availability !== "all" && c.availability !== filters.availability) {
      return false;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading caregivers…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2">Find Your Trusted Caregiver</h1>
          <p className="text-lg text-gray-500">
            {filteredCaregivers.length} caregivers available
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters (Desktop) */}
          <div className="hidden lg:block">
            <Card>
              <h3 className="mb-4">Filters</h3>

              {/* Experience */}
              <div className="mb-6">
                <label className="block font-semibold mb-2">Experience</label>
                {[["all", "All"], ["5", "5+ Years"], ["8", "8+ Years"]].map(
                  ([value, label]) => (
                    <label key={value} className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        value={value}
                        checked={filters.experience === value}
                        onChange={(e) =>
                          setFilters({ ...filters, experience: e.target.value })
                        }
                      />
                      {label}
                    </label>
                  )
                )}
              </div>

              {/* Availability */}
              <div>
                <label className="block font-semibold mb-2">Availability</label>
                {[["all", "All"], ["Available", "Available"], ["Busy", "Busy"]].map(
                  ([value, label]) => (
                    <label key={value} className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        value={value}
                        checked={filters.availability === value}
                        onChange={(e) =>
                          setFilters({ ...filters, availability: e.target.value })
                        }
                      />
                      {label}
                    </label>
                  )
                )}
              </div>
            </Card>
          </div>

          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow"
            >
              <Filter className="w-4 h-4" /> Filters
            </button>
          </div>

          {/* Caregiver Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCaregivers.map((caregiver) => (
              <Card
                key={caregiver.id}
                hover
                onClick={() => navigate(`/caregiver/${caregiver.id}`)}
              >
                <div className="flex gap-4">
                  <ImageWithFallback
                    src={
                      caregiver.photo ||
                      "https://via.placeholder.com/150"
                    }
                    alt={caregiver.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3>{caregiver.name}</h3>
                      {caregiver.verified && (
                        <BadgeCheck className="w-5 h-5 text-green-500" />
                      )}
                    </div>

                    <p className="text-sm text-gray-500">
                      {caregiver.qualification}
                    </p>

                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm">{caregiver.rating}</span>
                    </div>

                    <p className="text-sm text-gray-500 mt-1">
                      {caregiver.experience} years experience
                    </p>

                    <span
                      className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${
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
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
