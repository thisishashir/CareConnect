import { useEffect, useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Card } from "./Card";

/* API helper */
const API_BASE = "http://localhost:5000/api";
async function api<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error("API error");
  return res.json();
}

interface Stats {
  totalCaregivers: number;
  totalBookings: number;
  revenue: string;
}

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api<Stats>("/admin/dashboard").then(setStats);
  }, []);

  if (!stats) {
    return <div className="p-10">Loading dashboard…</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <h3>Total Caregivers</h3>
          <p className="text-3xl font-bold">{stats.totalCaregivers}</p>
        </Card>

        <Card>
          <h3>Total Bookings</h3>
          <p className="text-3xl font-bold">{stats.totalBookings}</p>
        </Card>

        <Card>
          <h3>Revenue</h3>
          <p className="text-3xl font-bold">{stats.revenue}</p>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
