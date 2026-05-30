import React from "react";
import { AlertTriangle, ClipboardCheck, FileText, ShieldCheck, Star } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import AppLayout from "../components/AppLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import { cropBreakdown, incomeBands, riskDistribution, trendData } from "../data/mockData.js";
import { getAssessments } from "../services/api.js";
import { mergeAssessments } from "../services/formatters.js";

export default function Dashboard() {
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    getAssessments()
      .then((data) => setAssessments(mergeAssessments(data)))
      .catch(() => setAssessments(mergeAssessments([])));
  }, []);

  const total = assessments.length || 1248;
  const average = assessments.length
    ? Math.round(assessments.reduce((sum, item) => sum + Number(item.score), 0) / assessments.length)
    : 76;
  const approved = assessments.filter((item) => Number(item.score) >= 70).length || 842;
  const highRisk = assessments.filter((item) => Number(item.score) < 50).length || 123;

  return (
    <AppLayout role="Loan Officer">
      <div className="page-heading">
        <h1>Welcome back, Ravi Kumar</h1>
        <p>Here's what's happening with your assessments today.</p>
      </div>
      <section className="stat-grid four">
        <StatCard icon={<FileText />} label="Total Assessments" value={total.toLocaleString("en-IN")} trend="+12.5%" helper="vs last month" />
        <StatCard icon={<Star />} label="Average Score" value={average} trend="+8.1%" helper="vs last month" />
        <StatCard icon={<ShieldCheck />} label="Approved Loans" value={approved.toLocaleString("en-IN")} trend="+14.6%" helper="vs last month" />
        <StatCard icon={<AlertTriangle />} label="High-Risk Cases" value={highRisk} trend="-5.2%" tone="red" helper="vs last month" />
      </section>

      <section className="dashboard-grid">
        <article className="panel chart-panel">
          <div className="panel-head">
            <h2>Score Trend</h2>
            <button className="select-button">Last 6 Months</button>
          </div>
          <ResponsiveContainer height={260}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0b8f3d" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#0b8f3d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#edf2ef" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="score" stroke="#0b8f3d" strokeWidth={4} fill="url(#scoreFill)" dot={{ r: 5, fill: "#ffffff", strokeWidth: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </article>

        <article className="panel risk-panel">
          <h2>Risk Distribution</h2>
          <div className="donut-row">
            <ResponsiveContainer width={260} height={260}>
              <PieChart>
                <Pie data={riskDistribution} innerRadius={72} outerRadius={106} dataKey="value" paddingAngle={2}>
                  {riskDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="legend-list">
              {riskDistribution.map((item) => (
                <p key={item.name}><i style={{ background: item.color }} />{item.name}<strong>{Math.round((item.value / 1248) * 100)}%</strong></p>
              ))}
            </div>
          </div>
          <div className="success-note"><ShieldCheck /> Low risk cases improved by 8.3% compared to last month</div>
        </article>
      </section>

      <section className="dashboard-grid lower">
        <article className="panel">
          <h2>Top Crops Assessed</h2>
          <div className="table-lite">
            {cropBreakdown.map((item) => (
              <div key={item.crop}>
                <span>{item.crop}</span>
                <meter min="0" max="320" value={item.assessments} />
                <strong>{item.assessments}</strong>
                <em>{item.share}</em>
              </div>
            ))}
          </div>
          <button className="subtle-button">View all crops</button>
        </article>
        <article className="panel">
          <div className="panel-head">
            <h2>Income Band Distribution</h2>
            <button className="select-button">This Month</button>
          </div>
          <ResponsiveContainer height={260}>
            <BarChart data={incomeBands}>
              <CartesianGrid stroke="#edf2ef" vertical={false} />
              <XAxis dataKey="band" tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="value" fill="#1faa55" radius={[8, 8, 0, 0]} barSize={42} />
            </BarChart>
          </ResponsiveContainer>
          <button className="subtle-button">View full breakdown</button>
        </article>
      </section>
    </AppLayout>
  );
}
