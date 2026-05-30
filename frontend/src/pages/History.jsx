import React from "react";
import { Calendar, Eye, Filter, RefreshCcw, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AppLayout from "../components/AppLayout.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { getAssessments } from "../services/api.js";
import { formatDate, getStatus, mergeAssessments } from "../services/formatters.js";

export default function History() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getAssessments()
      .then((data) => setRows(mergeAssessments(data)))
      .catch(() => setRows(mergeAssessments([])));
  }, []);

  return (
    <AppLayout role="Admin">
      <div className="page-heading">
        <h1>Assessment History</h1>
        <p>View and track all past loan assessments and their outcomes.</p>
      </div>
      <section className="panel filter-panel">
        <div>
          <label>Date Range</label>
          <button><Calendar /> 01 May 2025 - 31 May 2025</button>
        </div>
        <div>
          <label>Score Range</label>
          <button>Min Score</button>
          <span>-</span>
          <button>Max Score</button>
        </div>
        <div>
          <label>Status</label>
          <button>All Statuses</button>
        </div>
        <button className="btn ghost"><RefreshCcw /> Reset</button>
        <button className="btn primary"><Filter /> Apply Filters</button>
      </section>

      <section className="panel table-panel">
        <table>
          <thead>
            <tr>
              <th>Request ID <SlidersHorizontal size={14} /></th>
              <th>Date & Time <SlidersHorizontal size={14} /></th>
              <th>Score <SlidersHorizontal size={14} /></th>
              <th>Income Band <SlidersHorizontal size={14} /></th>
              <th>Status <SlidersHorizontal size={14} /></th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 10).map((row) => {
              const status = getStatus(Number(row.score));
              return (
                <tr key={row.request_id}>
                  <td>{row.request_id}</td>
                  <td>{formatDate(row.timestamp)}</td>
                  <td><span className={`score-dot ${status.toLowerCase()}`} /> <strong>{row.score}</strong> / 100</td>
                  <td>{row.annual_income_band}</td>
                  <td><StatusBadge status={status} /></td>
                  <td>
                    <Link className="view-button" to={`/assessment/${row.request_id}`}><Eye size={16} /> View Details</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="pagination">
          <span>Showing 1 to 10 of 54 assessments</span>
          <div>
            <button>‹</button><button className="active">1</button><button>2</button><button>3</button><button>4</button><button>5</button><button>›</button>
          </div>
          <button>10 / page</button>
        </div>
      </section>
    </AppLayout>
  );
}
