import React from "react";
import { Link, useLocation } from "react-router-dom";
import { HeartHandshake, LogIn, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const loc = useLocation();

  const Item = ({ to, children }) => (
    <Link className="navlink" to={to}>{children}</Link>
  );

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="container-max flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-blue-700">
          <HeartHandshake className="w-6 h-6" />
          CareBridge
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Item to="/signup">Signup</Item>
          <Item to="/login">Login</Item>
          <Item to="/dashboard">Dashboard</Item>
          <Item to="/caregivers">Find Caregivers</Item>
          <Item to="/bookings">My Bookings</Item>
          <Item to="/caregivers/profile">My Caregiver Profile</Item>
          {user ? (
            <button onClick={logout} className="btn btn-danger flex items-center gap-1">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary flex items-center gap-1">
              <LogIn className="w-4 h-4" /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
