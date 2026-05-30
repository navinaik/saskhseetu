import React from "react";
import { ArrowRight, Building2, Eye, LockKeyhole, Mail, Phone, Sprout, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import Logo from "../components/Logo.jsx";

export default function Signup() {
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    localStorage.setItem(
      "saakhsetu_user",
      JSON.stringify({ name: "Ravi Kumar", role: "Admin" })
    );
    navigate("/dashboard");
  }

  return (
    <main className="signup-page">
      <section className="signup-copy">
        <Logo />
        <span className="pill">AI-Powered · Data-Driven · Farmer-First</span>
        <h1>Smart Credit Scoring for a <span>Stronger Tomorrow</span></h1>
        <p>Instantly evaluate farmer credit eligibility using AI and data-driven insights.</p>
        <div className="signup-benefits">
          <article><Sprout /><strong>Smart Scoring</strong><span>Fair and insightful assessment</span></article>
          <article><LockKeyhole /><strong>Secure & Compliant</strong><span>Your data is safe and protected</span></article>
          <article><Building2 /><strong>Explainable Decisions</strong><span>Understand your score clearly</span></article>
          <article><ArrowRight /><strong>Real-Time Insights</strong><span>Get faster credit decisions</span></article>
        </div>
        <img src="/images/hero-farmer.png" alt="Farmer holding tablet in field" />
      </section>
      <section className="signup-form-wrap">
        <form className="signup-card" onSubmit={submit}>
          <span className="form-icon"><Sprout size={28} /></span>
          <h2>Create Your Account</h2>
          <p>Join SaakhSetu and get started with smart credit scoring.</p>
          <label>Full Name<div className="input-wrap"><UserRound /><input placeholder="Enter your full name" required /></div></label>
          <label>Email Address<div className="input-wrap"><Mail /><input type="email" placeholder="Enter your email address" required /></div></label>
          <label>Phone Number<div className="input-wrap"><Phone /><input placeholder="Enter your 10-digit mobile number" required /></div></label>
          <label>Password<div className="input-wrap"><LockKeyhole /><input type="password" placeholder="Enter your password" required /><Eye /></div></label>
          <label>Confirm Password<div className="input-wrap"><LockKeyhole /><input type="password" placeholder="Confirm your password" required /><Eye /></div></label>
          <label>Role or Organization<div className="input-wrap"><Building2 /><select defaultValue=""><option value="" disabled>Select your role or organization</option><option>Lender</option><option>Loan Officer</option><option>Admin</option><option>Agri Advisor</option></select></div></label>
          <label className="check-row"><input type="checkbox" required /> I agree to the <a>Terms of Service</a> and <a>Privacy Policy</a></label>
          <button className="btn primary full">Create Account <ArrowRight /></button>
          <div className="divider"><span>or</span></div>
          <p className="auth-link">Already have an account? <Link to="/login">Sign In</Link></p>
        </form>
      </section>
    </main>
  );
}
