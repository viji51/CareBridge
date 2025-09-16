import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState({ asPatient: 0, asCaregiver: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/bookings/mine");
        setSummary({
          asPatient: data.asPatient?.length || 0,
          asCaregiver: data.asCaregiver?.length || 0,
        });
      } catch {}
    };
    load();
  }, []);

  return (
    <div className="max-w-xl mx-auto card">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <p className="mt-3">Hello {user?.role === "caregiver" ? "Caregiver" : "Patient"} {user?.name}.</p>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="border rounded-xl p-4 text-center">
          <div className="text-3xl font-bold">{summary.asPatient}</div>
          <div className="text-slate-600 text-sm">Your booking requests</div>
        </div>
        <div className="border rounded-xl p-4 text-center">
          <div className="text-3xl font-bold">{summary.asCaregiver}</div>
          <div className="text-slate-600 text-sm">Requests to you</div>
        </div>
      </div>
      <button className="btn btn-danger mt-6" onClick={logout}>Logout</button>
    </div>
  );
}
