import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "caregiver" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(form);
      nav("/dashboard");
    } catch (e) {
      setError(e?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="max-w-xl mx-auto card">
      <h2 className="text-xl font-semibold mb-4">Signup</h2>
      {error && <div className="mb-3 text-red-600">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <div>
          <div className="label">Name</div>
          <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        </div>
        <div>
          <div className="label">Email</div>
          <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        </div>
        <div>
          <div className="label">Password</div>
          <input type="password" className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
        </div>
        <div>
          <div className="label">Role</div>
          <select className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option value="patient">Patient</option>
            <option value="caregiver">Caregiver</option>
          </select>
        </div>
        <button className="btn btn-primary w-full">Signup</button>
      </form>
    </div>
  );
}
