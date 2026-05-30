import React from "react";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Database,
  FileCheck2,
  Play,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

import Logo from "../components/Logo.jsx";
import ScoreGauge from "../components/ScoreGauge.jsx";

const featureCards = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Scoring",
    body: "Advanced models analyze alternative data for accuracy and fairness.",
  },
  {
    icon: FileCheck2,
    title: "Alternative Data Insights",
    body: "Considers farm activity, cash flows, and digital behavior beyond traditional credit.",
  },
  {
    icon: Clock3,
    title: "Faster Decisions",
    body: "Automated assessments enable quick turnaround and improved access.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Compliant",
    body: "Bank-grade security with privacy-first design and regulatory compliance.",
  },
];

const steps = [
  { icon: UserRound, title: "Farmer Onboarding", body: "Farmer shares basic details and consents to data access." },
  { icon: Database, title: "Data Collection", body: "We gather and verify alternative data from trusted sources." },
  { icon: BrainCircuit, title: "AI Credit Assessment", body: "Our scoring engine generates an explainable credit score." },
  { icon: CheckCircle2, title: "Decision & Offer", body: "Lenders receive the score and extend the right credit quickly." },
];

export default function Landing() {
  return (
    <main className="landing">
      <section className="landing-hero">
        <nav className="landing-nav">
          <Logo />
          <div className="nav-links">
            <a href="#home" className="active">Home</a>
            <a href="#features">Features</a>
            <a href="#how">How It Works</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>
          <Link to="/signup" className="btn primary small">
            Get Started <ArrowRight size={18} />
          </Link>
        </nav>

        <div className="hero-grid" id="home">
          <div className="hero-copy">
            <span className="pill"><Sparkles size={17} /> AI Powered</span>
            <h1>
              Smarter Credit Scoring for a <span>Stronger Tomorrow</span>
            </h1>
            <p>
              SaakhSetu uses AI and alternative data to deliver fast, fair, and accurate
              loan assessments for farmers.
            </p>
            <div className="hero-actions">
              <Link to="/signup" className="btn primary">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/login" className="btn ghost">
                Watch Demo <Play size={18} />
              </Link>
            </div>
            <div className="trust-line">
              <ShieldCheck size={18} /> Secure · Transparent · Inclusive
            </div>
          </div>
          <div className="hero-visual">
            <img src="/images/hero-farmer.png" alt="Farmer using digital loan scoring" />
            <div className="score-card floating">
              <p>Your Credit Score</p>
              <ScoreGauge score={82} size="compact" />
              <div className="loan-chip">
                <span>Eligible Loan Amount</span>
                <strong>₹2,50,000</strong>
                <small><ShieldCheck size={14} /> Assessment completed securely</small>
              </div>
            </div>
          </div>
        </div>

        <div className="feature-strip" id="features">
          {featureCards.map(({ icon: Icon, title, body }) => (
            <article key={title}>
              <span><Icon size={30} /></span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" id="how">
        <span className="eyebrow">HOW IT WORKS</span>
        <h2>Simple steps. Smarter lending.</h2>
        <div className="steps-grid">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <article className="step-card" key={title}>
              <b>{index + 1}</b>
              <span><Icon size={28} /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="stats-strip">
          <span><Sprout size={20} /> Trusted by farmers. Preferred by lenders. Built for impact.</span>
          <strong>10M+ <small>Assessments</small></strong>
          <strong>500+ <small>Partners</small></strong>
          <strong>50K+ <small>Villages</small></strong>
          <strong>99.9% <small>Uptime</small></strong>
        </div>
      </section>
    </main>
  );
}
