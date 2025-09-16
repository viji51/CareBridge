// client/src/pages/Caregivers.jsx
import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { CalendarPlus, CheckCircle } from "lucide-react";
import avatar from "../assets/avatar-caregiver.svg";

export default function Caregivers() {
  const { user } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [booking, setBooking] = useState(null);
  const [success, setSuccess] = useState(null);

  // Load caregivers
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/caregivers");
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err?.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Book appointment directly
  const handleBook = async (caregiverId) => {
    if (!user) {
      alert("Please log in to book an appointment.");
      return;
    }

    try {
      setBooking(caregiverId);
      setSuccess(null);

      // ✅ Correct booking API call
      const { data } = await api.post("/bookings", {
        caregiverId,
        startDate: new Date().toISOString(),
        hours: 1,
        notes: "Auto-booked",
      });

      setSuccess(
        `Appointment booked with ${data.caregiver?.user?.name || "caregiver"}!`
      );
    } catch (err) {
      alert(err?.response?.data?.message || err.message);
    } finally {
      setBooking(null);
    }
  };

  // UI states
  if (loading) return <p className="text-slate-500">Loading caregivers…</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!items.length) return <p className="text-slate-500">No caregivers found.</p>;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Caregivers</h2>

      {success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded flex items-center gap-2">
          <CheckCircle size={18} /> {success}
        </div>
      )}

      <div className="space-y-4">
        {items.map((c) => (
          <div
            key={c._id}
            className="card p-4 flex gap-4 items-start border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <img
              src={c.photoUrl || avatar}
              alt="caregiver avatar"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="font-semibold text-lg">
                {c.user?.name || "Unknown"} · {c.title || "Caregiver"}
              </div>
              <div className="text-sm text-slate-600">
                {c.city || "—"} · ₹{c.hourlyRate || "—"}/hr
              </div>
              <p className="text-slate-600 mt-2">{c.bio || ""}</p>
            </div>

            {/* Inline Book Button */}
            {user && (
              <button
                onClick={() => handleBook(c._id)}
                disabled={booking === c._id}
                className="btn flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {booking === c._id ? "Booking…" : <><CalendarPlus size={18} /> Book</>}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
