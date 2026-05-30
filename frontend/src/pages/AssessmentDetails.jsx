import React from "react";
import {
  ArrowLeft,
  CalendarDays,
  Download,
  FileCheck2,
  IdCard,
  IndianRupee,
  Leaf,
  MapPin,
  Percent,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import AppLayout from "../components/AppLayout.jsx";
import ScoreGauge from "../components/ScoreGauge.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { reasonCopy } from "../data/mockData.js";
import { getAssessment } from "../services/api.js";
import {
  findAssessment,
  formatCurrency,
  formatDate,
  getApprovedLimit,
  getInterestRate,
  getRisk,
  getStatus,
} from "../services/formatters.js";

export default function AssessmentDetails() {
  const { requestId } = useParams();
  const [assessment, setAssessment] = useState(null);

  useEffect(() => {
    getAssessment(requestId)
      .then(setAssessment)
      .catch(() => setAssessment(findAssessment(requestId)));
  }, [requestId]);

  const data = assessment || findAssessment(requestId);
  const score = Number(data.score);
  const limit = getApprovedLimit(data.annual_income_band, score);

  return (
    <AppLayout>
      <div className="page-toolbar">
        <div className="page-heading">
          <h1>Assessment Details</h1>
          <p>Comprehensive view of assessment results and supporting information.</p>
        </div>
        <div className="toolbar-actions">
          <Link to="/history" className="btn ghost"><ArrowLeft /> Back to History</Link>
          <button className="btn primary"><Download /> Export Report</button>
        </div>
      </div>

      <section className="panel farmer-profile">
        <img src="/images/farmer-avatar.png" alt="Mahesh Kumar" />
        <div>
          <span className="green-line">Farmer Information</span>
          <h2>Mahesh Kumar</h2>
          <Info icon={<UserRound />} label="Customer ID" value="CUST-2025-004587" />
          <Info icon={<Phone />} label="Mobile Number" value="98765 43210" />
          <Info icon={<MapPin />} label="Location" value="Village Rampur, Tehsil Sadar, District Lucknow, Uttar Pradesh" />
        </div>
        <div className="profile-columns">
          <Info icon={<IdCard />} label="Assessment ID" value={data.request_id} />
          <Info icon={<CalendarDays />} label="Assessment Date" value={formatDate(data.timestamp)} />
          <Info icon={<FileCheck2 />} label="Assessment Type" value="New Loan Assessment" />
          <Info icon={<ShieldCheck />} label="Data Source" value="Bank Statement, Land Records, Income Data, Bureau" />
        </div>
        <div className="profile-columns">
          <Info icon={<Leaf />} label="Crop Type" value={data.crop_type} />
          <Info icon={<MapPin />} label="Land Area (owned)" value={`${data.land_area_acres} Acres`} />
          <Info icon={<IndianRupee />} label="Annual Income Band" value={data.annual_income_band} />
          <Info icon={<ShieldCheck />} label="Repayment History Score" value={`${data.repayment_history_score} / 100`} />
        </div>
      </section>

      <section className="details-grid">
        <article className="panel score-summary-card">
          <h2>Score Summary</h2>
          <ScoreGauge score={score} />
          <div className="summary-metrics">
            <span>Score Trend <strong>+6.5%</strong><small>vs last assessment</small></span>
            <span>Model Version <strong>v2.3.0</strong></span>
            <span>Percentile Rank <strong>72.5%</strong><small>vs similar farmers</small></span>
          </div>
        </article>
        <article className="panel risk-approval-card">
          <h2>Risk & Approval</h2>
          <KeyValue icon={<ShieldCheck />} label="Risk Level" value={getRisk(score)} badge />
          <KeyValue icon={<IndianRupee />} label="Approved Loan Limit" value={formatCurrency(limit)} />
          <KeyValue icon={<Percent />} label="Interest Rate (p.a.)" value={getInterestRate(score)} />
          <KeyValue icon={<CalendarDays />} label="Loan Tenure" value="24 Months" />
          <div className="success-note"><ShieldCheck /> This assessment meets the bank's policy criteria for approval.</div>
        </article>
        <article className="panel snapshot-card">
          <h2>Assessment Snapshot</h2>
          {[
            ["Assessment Date & Time", formatDate(data.timestamp)],
            ["Valid Until", "21 Nov 2025"],
            ["Assessment Channel", "Web Portal"],
            ["Assessment Initiated By", "Ravi Kumar"],
            ["Last Updated", formatDate(data.timestamp)],
          ].map(([label, value]) => (
            <p key={label}><span>{label}</span><strong>{value}</strong></p>
          ))}
        </article>
      </section>

      <section className="panel reason-table">
        <h2>Reason Codes</h2>
        <table>
          <thead>
            <tr><th>Code</th><th>Category</th><th>Reason</th><th>Impact</th><th>Description</th></tr>
          </thead>
          <tbody>
            {data.reason_codes.map((code, index) => {
              const copy = reasonCopy[code] || { title: code, description: "Contributed to score." };
              return (
                <tr key={code}>
                  <td>RC-0{index + 1}</td>
                  <td>{copy.title.split(" ").slice(-2).join(" ")}</td>
                  <td>{copy.title}</td>
                  <td><StatusBadge status={getStatus(score)} /></td>
                  <td>{copy.description}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <div className="info-footnote"><ShieldCheck /> Score range: 0 - 100 · Higher score indicates lower risk</div>
    </AppLayout>
  );
}

function Info({ icon, label, value }) {
  return (
    <p className="profile-info">
      <span>{icon}</span>
      <small>{label}</small>
      <strong>{value}</strong>
    </p>
  );
}

function KeyValue({ icon, label, value, badge }) {
  return (
    <p className="key-value">
      <span>{icon}</span>
      <small>{label}</small>
      {badge ? <StatusBadge status={value} /> : <strong>{value}</strong>}
    </p>
  );
}
