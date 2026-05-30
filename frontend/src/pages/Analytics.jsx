import React from "react";
import { AlertTriangle, CheckCircle2, Download, FileText, IndianRupee, RotateCcw, Star, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import AppLayout from "../components/AppLayout.jsx";
import StatCard from "../components/StatCard.jsx";
import { analyticsTrend, cropBreakdown, incomeBands, riskDistribution } from "../data/mockData.js";

export default function Analytics() {
  return (
    <AppLayout title="Analytics" role="Admin">
      <div className="analytics-filters">
        <button>May 01, 2024 - May 31, 2024</button>
        <button>All Branches</button>
        <button>All Loan Types</button>
        <button>All Crops</button>
        <button className="btn ghost"><RotateCcw /> Reset</button>
        <button className="btn primary"><Download /> Export</button>
      </div>

      <section className="stat-grid five">
        <StatCard icon={<FileText />} label="Total Assessments" value="1,248" trend="+12.5%" helper="vs Apr 01 - Apr 30, 2024" />
        <StatCard icon={<CheckCircle2 />} label="Approval Rate" value="67.6%" trend="+8.3%" helper="vs Apr 01 - Apr 30, 2024" />
        <StatCard icon={<Star />} label="Average Score" value="76.4" trend="+6.1%" tone="amber" helper="vs Apr 01 - Apr 30, 2024" />
        <StatCard icon={<AlertTriangle />} label="High Risk Cases" value="123" trend="-5.2%" tone="red" helper="vs Apr 01 - Apr 30, 2024" />
        <StatCard icon={<IndianRupee />} label="Disbursed Amount" value="₹23.40 Cr" trend="+15.6%" helper="vs Apr 01 - Apr 30, 2024" />
      </section>

      <section className="analytics-grid">
        <article className="panel wide-chart">
          <div className="panel-head"><h2>Assessment Trend</h2><button className="select-button">Daily</button></div>
          <ResponsiveContainer height={315}>
            <ComposedChart data={analyticsTrend}>
              <CartesianGrid stroke="#edf2ef" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="assessments" fill="#0b8f3d" radius={[6, 6, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="average" stroke="#6b7280" strokeDasharray="5 5" strokeWidth={3} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="chart-summary">
            <span>Total Assessments <strong>1,248</strong></span>
            <span>Approved <strong>844</strong></span>
            <span>Rejected <strong>304</strong></span>
            <span>Pending <strong>100</strong></span>
          </div>
        </article>

        <article className="panel">
          <h2>Score Distribution</h2>
          <div className="donut-row analytics">
            <ResponsiveContainer width={270} height={270}>
              <PieChart>
                <Pie data={riskDistribution} innerRadius={72} outerRadius={108} dataKey="value">
                  {riskDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="legend-list">
              {riskDistribution.map((item) => (
                <p key={item.name}><i style={{ background: item.color }} />{item.name}<strong>{item.value}</strong></p>
              ))}
            </div>
          </div>
          <strong className="green-line">Avg. Score: 76.4</strong>
        </article>
      </section>

      <section className="triple-grid">
        <MiniTable title="Risk Category Overview" rows={riskDistribution.map((item) => ({ label: item.name, value: item.value, share: `${((item.value / 1248) * 100).toFixed(1)}%`, color: item.color }))} />
        <MiniTable title="Top Crops by Assessments" rows={cropBreakdown.map((item) => ({ label: item.crop, value: item.assessments, share: item.share, color: "#62bd67" }))} />
        <article className="panel mini-table-panel">
          <h2>Income Band Insights</h2>
          <ResponsiveContainer height={210}>
            <BarChart data={incomeBands} layout="vertical" margin={{ left: 18 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="band" width={70} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#62bd67" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mini-total"><strong>Total</strong><strong>1,248</strong><strong>100%</strong></div>
        </article>
      </section>

      <section className="panel insights-row">
        <Insight icon={<TrendingUp />} label="Assessments increased by" value="12.5%" />
        <Insight icon={<CheckCircle2 />} label="Approval rate improved by" value="8.3%" />
        <Insight icon={<Star />} label="Average score improved by" value="6.1 points" />
        <Insight icon={<IndianRupee />} label="Disbursed amount increased by" value="15.6%" />
        <Insight icon={<AlertTriangle />} label="High risk cases decreased by" value="5.2%" tone="red" />
      </section>
    </AppLayout>
  );
}

function MiniTable({ title, rows }) {
  return (
    <article className="panel mini-table-panel">
      <h2>{title}</h2>
      {rows.map((row) => (
        <div className="mini-row" key={row.label}>
          <span>{row.label}</span>
          <meter min="0" max="500" value={row.value} style={{ "--meter": row.color }} />
          <strong>{row.value}</strong>
          <em>{row.share}</em>
        </div>
      ))}
      <div className="mini-total"><strong>Total</strong><strong>1,248</strong><strong>100%</strong></div>
    </article>
  );
}

function Insight({ icon, label, value, tone = "green" }) {
  return (
    <article className={`insight ${tone}`}>
      <span>{icon}</span>
      <p>{label}<strong>{value}</strong><small>compared to last month.</small></p>
    </article>
  );
}
