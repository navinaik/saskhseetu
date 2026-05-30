import React from "react";
import { CalendarCheck, Download, IndianRupee, Percent, RefreshCw, ShieldCheck, Sprout } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import AppLayout from "../components/AppLayout.jsx";
import ScoreGauge from "../components/ScoreGauge.jsx";
import { reasonCopy } from "../data/mockData.js";
import { getAssessment } from "../services/api.js";
import { findAssessment, formatCurrency, formatDate, getApprovedLimit, getInterestRate, getRisk } from "../services/formatters.js";

export default function AssessmentResult() {
  const { requestId } = useParams();
  const location = useLocation();
  const [assessment, setAssessment] = useState(location.state?.assessment || null);

  useEffect(() => {
    if (assessment) return;
    getAssessment(requestId)
      .then(setAssessment)
      .catch(() => setAssessment(findAssessment(requestId)));
  }, [requestId, assessment]);

  const data = assessment || findAssessment(requestId);
  const score = Number(data.score);
  const limit = getApprovedLimit(data.annual_income_band, score);

  return (
    <AppLayout role="Farmer">
      <div className="page-toolbar">
        <div className="page-heading">
          <h1>Assessment Result</h1>
          <p>Here's an overview of your creditworthiness.</p>
        </div>
        <div className="toolbar-actions">
          <button className="btn ghost"><Download /> Download PDF</button>
          <Link to="/new-assessment" className="btn primary"><RefreshCw /> New Assessment</Link>
        </div>
      </div>

      <section className="panel result-summary">
        <div className="result-gauge">
          <ScoreGauge score={score} />
          <p>Score generated on</p>
          <strong>{formatDate(data.timestamp)}</strong>
        </div>
        <div className="result-facts">
          <Fact icon={<ShieldCheck />} label="Risk Level" value={getRisk(score)} />
          <Fact icon={<IndianRupee />} label="Approved Limit" value={formatCurrency(limit)} />
          <Fact icon={<Percent />} label="Interest Rate (p.a.)" value={getInterestRate(score)} />
        </div>
      </section>

      <section className="panel reason-panel">
        <h2>Top 3 Reason Codes</h2>
        {data.reason_codes.map((code) => {
          const copy = reasonCopy[code] || { title: code, description: "This factor contributed to the final score." };
          return (
            <article key={code} className="reason-row">
              <span><CalendarCheck /></span>
              <div>
                <strong>{copy.title}</strong>
                <p>{copy.description}</p>
              </div>
            </article>
          );
        })}
      </section>

      <div className="panel advice-banner">
        <ShieldCheck />
        <span>Keep up the good work! Maintaining your financial discipline will help you unlock better credit opportunities.</span>
        <Sprout />
      </div>
    </AppLayout>
  );
}

function Fact({ icon, label, value }) {
  return (
    <article>
      <span>{icon}</span>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
    </article>
  );
}
