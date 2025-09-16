import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import avatar from "../assets/avatar-caregiver.svg";

function Field({ label, hint, children }) {
  return (
    <div className="mb-4">
      <label className="label">{label}</label>
      {hint ? <div className="text-xs text-slate-500 mb-1">{hint}</div> : null}
      {children}
    </div>
  );
}

export default function CaregiverProfile() {
  const [form, setForm] = useState({
    title: "", bio: "", skills: "", services: "",
    hourlyRate: "", experienceYears: "",
    city: "", state: "", pincode: "", photoUrl: ""
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/caregivers/profile/me");
        if (data) {
          setForm({
            title: data.title || "",
            bio: data.bio || "",
            skills: (data.skills || []).join(", "),
            services: (data.services || []).join(", "),
            hourlyRate: data.hourlyRate?.toString() || "",
            experienceYears: data.experienceYears?.toString() || "",
            city: data.city || "",
            state: data.state || "",
            pincode: data.pincode || "",
            photoUrl: data.photoUrl || ""
          });
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    const payload = {
      ...form,
      hourlyRate: form.hourlyRate ? Number(form.hourlyRate) : 0,
      experienceYears: form.experienceYears ? Number(form.experienceYears) : 0,
      skills: form.skills.split(",").map(s => s.trim()).filter(Boolean),
      services: form.services.split(",").map(s => s.trim()).filter(Boolean),
    };
    try {
      await api.post("/caregivers/profile", payload);
      setMsg("Profile saved ✅");
    } catch (err) {
      console.error(err);
      setMsg("Failed to save. Please try again.");
    }
  };

  const f = form; // shorthand

  return (
    <div className="container">
      <div className="header-space" />
      <div className="card max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <img src={f.photoUrl || avatar} alt="Caregiver avatar" className="w-20 h-20 rounded-2xl object-cover border" />
          <div>
            <h2 className="text-xl font-bold">Caregiver Profile</h2>
            <p className="text-slate-600 text-sm">Keep your profile complete to appear higher in search.</p>
          </div>
        </div>

        {msg && <div className="mb-4 text-sm">{msg}</div>}

        <form onSubmit={onSubmit}>
          <Field label="Title" hint="e.g., Certified Nursing Assistant">
            <input
              type="text"
              className="input"
              value={f.title}
              onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Your headline"
            />
          </Field>

          <Field label="Bio" hint="2–3 lines about you">
            <textarea
              className="input h-28"
              value={f.bio}
              onChange={(e) => setForm(prev => ({ ...prev, bio: e.target.value }))}
              placeholder="Brief introduction"
            />
          </Field>

          <div className="grid md:grid-cols-2 gap-3">
            <Field label="Skills (comma separated)">
              <input
                type="text"
                className="input"
                value={f.skills}
                onChange={(e) => setForm(prev => ({ ...prev, skills: e.target.value }))}
                placeholder="e.g., elder care, wound dressing"
              />
            </Field>

            <Field label="Services (comma separated)">
              <input
                type="text"
                className="input"
                value={f.services}
                onChange={(e) => setForm(prev => ({ ...prev, services: e.target.value }))}
                placeholder="e.g., bathing, meal prep"
              />
            </Field>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <Field label="Hourly Rate (₹)">
              <input
                type="number"
                className="input"
                inputMode="decimal"
                value={f.hourlyRate}
                onChange={(e) => setForm(prev => ({ ...prev, hourlyRate: e.target.value }))}
                placeholder="eg. 500"
              />
            </Field>

            <Field label="Experience (years)">
              <input
                type="number"
                className="input"
                inputMode="numeric"
                value={f.experienceYears}
                onChange={(e) => setForm(prev => ({ ...prev, experienceYears: e.target.value }))}
                placeholder="eg. 3"
              />
            </Field>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            <Field label="City">
              <input
                type="text"
                className="input"
                value={f.city}
                onChange={(e) => setForm(prev => ({ ...prev, city: e.target.value }))}
                placeholder="eg. Coimbatore"
              />
            </Field>
            <Field label="State">
              <input
                type="text"
                className="input"
                value={f.state}
                onChange={(e) => setForm(prev => ({ ...prev, state: e.target.value }))}
                placeholder="eg. Tamil Nadu"
              />
            </Field>
            <Field label="Pincode">
              <input
                type="text"
                className="input"
                value={f.pincode}
                onChange={(e) => setForm(prev => ({ ...prev, pincode: e.target.value }))}
                placeholder="eg. 641659"
              />
            </Field>
          </div>

          <Field label="Photo URL (optional)">
            <input
              type="url"
              className="input"
              value={f.photoUrl}
              onChange={(e) => setForm(prev => ({ ...prev, photoUrl: e.target.value }))}
              placeholder="https://..."
            />
          </Field>

          <button className="btn btn-primary w-full">Save Profile</button>
        </form>
      </div>
    </div>
  );
}
