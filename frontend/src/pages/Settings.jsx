import React from "react";
import { Bell, Building2, Camera, Mail, Phone, Save, ShieldCheck, Smartphone, TrendingUp, UserRound } from "lucide-react";
import { useState } from "react";

import AppLayout from "../components/AppLayout.jsx";

export default function Settings() {
  const [toggles, setToggles] = useState({
    email: true,
    sms: false,
    product: true,
  });

  function flip(key) {
    setToggles((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <AppLayout title="Settings" role="Admin">
      <div className="page-heading">
        <h1>Settings</h1>
        <p>Manage your profile and preferences.</p>
      </div>

      <section className="panel settings-panel">
        <div className="settings-tabs">
          <button className="active">Profile</button>
          <button>Change Password</button>
          <button>Notifications</button>
        </div>
        <div className="settings-grid">
          <aside className="profile-card">
            <div className="avatar-large">
              <img src="/images/farmer-avatar.png" alt="Ravi Kumar" />
              <button><Camera size={20} /></button>
            </div>
            <h2>Ravi Kumar</h2>
            <strong>Admin</strong>
            <div className="profile-lines">
              <p><Mail /> ravi.kumar@saakhsetu.com</p>
              <p><Phone /> +91 98765 43210</p>
              <p><ShieldCheck /> Administrator</p>
              <p><Building2 /> SaakhSetu Agritech Pvt. Ltd.</p>
            </div>
            <div className="green-callout">Together, we're building stronger farms and a prosperous future.</div>
          </aside>
          <form className="profile-form">
            <label>Full Name<div className="input-wrap"><UserRound /><input defaultValue="Ravi Kumar" /></div></label>
            <label>Email Address<div className="input-wrap"><Mail /><input defaultValue="ravi.kumar@saakhsetu.com" /></div></label>
            <div className="form-row">
              <label>Phone Number<div className="input-wrap"><Phone /><input defaultValue="+91 98765 43210" /></div></label>
              <label>Role<div className="input-wrap"><ShieldCheck /><select defaultValue="Administrator"><option>Administrator</option><option>Loan Officer</option><option>Agri Advisor</option></select></div></label>
            </div>
            <label>Organization<div className="input-wrap"><Building2 /><input defaultValue="SaakhSetu Agritech Pvt. Ltd." /></div></label>
            <div className="preferences">
              <h3>Preferences</h3>
              <Toggle icon={<Bell />} title="Email Notifications" body="Receive important updates and alerts via email" active={toggles.email} onClick={() => flip("email")} />
              <Toggle icon={<Smartphone />} title="SMS Notifications" body="Receive important updates and alerts via SMS" active={toggles.sms} onClick={() => flip("sms")} />
              <Toggle icon={<TrendingUp />} title="Product Updates" body="Get notified about new features and improvements" active={toggles.product} onClick={() => flip("product")} />
            </div>
            <button type="button" className="btn primary save-button"><Save /> Save Changes</button>
          </form>
        </div>
      </section>
    </AppLayout>
  );
}

function Toggle({ icon, title, body, active, onClick }) {
  return (
    <article className="toggle-row">
      <span>{icon}</span>
      <div>
        <strong>{title}</strong>
        <p>{body}</p>
      </div>
      <button type="button" className={`toggle ${active ? "active" : ""}`} onClick={onClick} aria-label={title}>
        <i />
      </button>
    </article>
  );
}
