import React, { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Bookings() {
  const [data, setData] = useState({ asPatient: [], asCaregiver: [] });

  const load = async () => {
    const { data } = await api.get("/bookings/mine");
    setData(data);
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="card">
      <div className="mb-4">
        <label className="label">Viewing</label>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2">As Patient</h3>
          {data.asPatient.length === 0 ? <div className="text-slate-500">No bookings yet.</div> : (
            <ul className="space-y-2">
              {data.asPatient.map(b => <li key={b._id} className="border rounded-xl p-3">
                With caregiver: <b>{b.caregiver?.name}</b> on {new Date(b.startDate).toLocaleString()} · {b.hours}h · {b.status}
              </li>)}
            </ul>
          )}
        </div>
        <div>
          <h3 className="font-semibold mb-2">As Caregiver</h3>
          {data.asCaregiver.length === 0 ? <div className="text-slate-500">No bookings yet.</div> : (
            <ul className="space-y-2">
              {data.asCaregiver.map(b => <li key={b._id} className="border rounded-xl p-3">
                From patient: <b>{b.patient?.name}</b> on {new Date(b.startDate).toLocaleString()} · {b.hours}h · {b.status}
              </li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
