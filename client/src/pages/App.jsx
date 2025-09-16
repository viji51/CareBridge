import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import AuthProvider, { useAuth } from "../context/AuthContext";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Caregivers from "./Caregivers";
import Bookings from "./Bookings";
import CaregiverProfile from "./CaregiverProfile";
import Verify from "./Verify";

function Protected({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="container-max py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/caregivers" element={<Caregivers />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/bookings" element={<Protected><Bookings /></Protected>} />
          <Route path="/caregivers/profile" element={<Protected><CaregiverProfile /></Protected>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
