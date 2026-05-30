import React from "react";
import { Bell, Menu } from "lucide-react";

export default function Topbar({ title, role = "Loan Officer" }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <Menu size={26} />
        {title && <h1>{title}</h1>}
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={22} />
          <span className="notification-dot" />
        </button>
        <img src="/images/farmer-avatar.png" alt="Ravi Kumar" className="avatar" />
        <div className="user-copy">
          <strong>Ravi Kumar</strong>
          <span>{role}</span>
        </div>
      </div>
    </header>
  );
}
