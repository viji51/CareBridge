import React from "react";
import { Link } from "react-router-dom";
import hero from "../assets/hero-care.svg";

export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <div className="hero-left">
          <span className="badge">Trusted • Verified • Local</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-4">
            Find trusted in‑home caregivers
          </h1>
          <p className="text-slate-600 mt-3">
            Search, filter and book vetted caregivers near you. Profiles include skills,
            services, background checks and real reviews — built as a real‑world sample project.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/caregivers" className="btn btn-primary">Find Caregivers</Link>
            <Link to="/signup" className="btn">Create Account</Link>
          </div>
          <p className="text-xs text-slate-500 mt-4">
            CareBridge supports authentication, profile management, search & booking.
          </p>
        </div>
        <div className="hero-right">
          <img src={hero} alt="Illustration of caregiver helping at home" className="w-full max-w-md" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-10">
        <div className="card">
          <h3 className="font-semibold">Smart search</h3>
          <p className="text-slate-600 mt-2">Filter by skills, city and hourly rate with instant results.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold">Verified caregivers</h3>
          <p className="text-slate-600 mt-2">Profiles include skills, years of experience and ratings.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold">One‑click booking</h3>
          <p className="text-slate-600 mt-2">Request a slot and track status from your dashboard.</p>
        </div>
      </div>

      <div className="footer">© {new Date().getFullYear()} CareBridge • Demo app for portfolio</div>
    </div>
  );
}
