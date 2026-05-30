import React from "react";
import { LockKeyhole, Mail } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Logo from "../components/Logo.jsx";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const next = location.state?.from || "/dashboard";

  function submit(event) {
    event.preventDefault();
    localStorage.setItem(
      "saakhsetu_user",
      JSON.stringify({ name: "Ravi Kumar", role: "Loan Officer" })
    );
    navigate(next);
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <Logo />
        <div className="auth-welcome">
          <h1>Welcome Back!</h1>
          <p>Sign in to continue to your account and empower better lending decisions.</p>
        </div>
        <img src="/images/auth-landscape.png" alt="Green rural farming landscape" />
      </section>
      <section className="auth-panel">
        <form className="auth-card" onSubmit={submit}>
          <span className="form-icon"><LockKeyhole size={26} /></span>
          <h2>Sign In</h2>
          <p>Enter your credentials to access your account.</p>
          <label>
            Email
            <div className="input-wrap">
              <Mail size={20} />
              <input type="email" placeholder="Enter your email" defaultValue="ravi.kumar@saakhsetu.com" />
            </div>
          </label>
          <label>
            Password
            <div className="input-wrap">
              <LockKeyhole size={20} />
              <input type="password" placeholder="Enter your password" defaultValue="password" />
            </div>
          </label>
          <div className="form-row between">
            <label className="check-row">
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <a href="#forgot">Forgot Password?</a>
          </div>
          <button className="btn primary full">Sign In</button>
          <div className="divider"><span>or</span></div>
          <p className="auth-link">Don't have an account? <Link to="/signup">Sign up</Link></p>
        </form>
      </section>
    </main>
  );
}
