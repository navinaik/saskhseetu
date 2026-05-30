import React from "react";
import {
  BarChart3,
  ClipboardList,
  FileClock,
  Gauge,
  History,
  Home,
  LogOut,
  PlusCircle,
  Settings,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import Logo from "./Logo.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/new-assessment", label: "New Assessment", icon: PlusCircle },
  { to: "/assessment/req-2025-05-31-00124", label: "Assessments", icon: ClipboardList },
  { to: "/results/req-2025-05-31-00124", label: "Results", icon: Gauge },
  { to: "/history", label: "History", icon: History },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("saakhsetu_user");
    navigate("/login");
  }

  return (
    <aside className="sidebar">
      <Logo />
      <nav className="sidebar-nav">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={`${label}-${to}`} to={to} className="sidebar-link">
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-card">
        <div className="seedling"> </div>
        <p>Better insights.</p>
        <p>Stronger lending.</p>
        <p>Growing together.</p>
      </div>
      <button className="logout-button" onClick={logout}>
        <LogOut size={22} />
        Logout
      </button>
    </aside>
  );
}
