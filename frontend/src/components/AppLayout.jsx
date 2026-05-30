import React from "react";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function AppLayout({ children, title, role }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Topbar title={title} role={role} />
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
