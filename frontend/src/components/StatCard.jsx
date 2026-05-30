import React from "react";

export default function StatCard({ icon, label, value, trend, tone = "green", helper }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div>
        <p className="muted">{label}</p>
        <h3>{value}</h3>
        <span className={`trend ${trend?.startsWith("-") ? "down" : "up"}`}>{trend}</span>
        {helper && <small>{helper}</small>}
      </div>
    </article>
  );
}
