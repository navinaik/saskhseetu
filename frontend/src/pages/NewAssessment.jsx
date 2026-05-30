import React from "react";
import { AlertCircle, Calculator, ChevronDown, IndianRupee, Leaf, ShieldCheck, WalletCards } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AppLayout from "../components/AppLayout.jsx";
import { getApiError, scoreAssessment } from "../services/api.js";

const initialForm = {
  land_area_acres: "",
  crop_type: "",
  repayment_history_score: "",
  annual_income_band: "",
};

export default function NewAssessment() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.land_area_acres || Number(form.land_area_acres) <= 0) {
      nextErrors.land_area_acres = "Please enter a valid land area greater than 0.";
    }
    if (!form.crop_type) nextErrors.crop_type = "Please select a crop type.";
    if (form.repayment_history_score === "" || Number(form.repayment_history_score) < 0 || Number(form.repayment_history_score) > 100) {
      nextErrors.repayment_history_score = "Score must be between 0 and 100.";
    }
    if (!form.annual_income_band) nextErrors.annual_income_band = "Please select an income band.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function submit(event) {
    event.preventDefault();
    setApiError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await scoreAssessment({
        land_area_acres: Number(form.land_area_acres),
        crop_type: form.crop_type,
        repayment_history_score: Number(form.repayment_history_score),
        annual_income_band: form.annual_income_band,
      });
      navigate(`/results/${result.request_id}`, { state: { assessment: { ...form, ...result } } });
    } catch (error) {
      setApiError(getApiError(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppLayout title="New Loan Assessment" role="Agri Advisor">
      <div className="assessment-layout">
        <form className="panel assessment-form" onSubmit={submit}>
          <div className="form-title">
            <span><Calculator /></span>
            <div>
              <h2>New Loan Assessment</h2>
              <p>Enter land and financial details to calculate a smart credit score.</p>
            </div>
          </div>
          <Field label="Land Area (in acres)" required help="Enter total cultivable land area you own." error={errors.land_area_acres}>
            <div className="input-wrap"><Leaf /><input type="number" min="0" step="0.01" placeholder="Enter land area" value={form.land_area_acres} onChange={(e) => updateField("land_area_acres", e.target.value)} /><span className="suffix">acres</span></div>
          </Field>
          <Field label="Crop Type" required help="Select the primary crop you cultivate." error={errors.crop_type}>
            <div className="input-wrap"><Leaf /><select value={form.crop_type} onChange={(e) => updateField("crop_type", e.target.value)}><option value="">Select crop type</option><option>Wheat</option><option>Paddy</option><option>Sugarcane</option><option>Cotton</option><option>Maize</option><option>Chickpea</option></select><ChevronDown /></div>
          </Field>
          <Field label="Repayment History Score (0 to 100)" required help="Your past repayment behavior with banks or lenders." error={errors.repayment_history_score}>
            <div className="input-wrap"><ShieldCheck /><input type="number" min="0" max="100" placeholder="Enter score (0 to 100)" value={form.repayment_history_score} onChange={(e) => updateField("repayment_history_score", e.target.value)} /><span className="suffix">/ 100</span></div>
          </Field>
          <Field label="Annual Income Band" required help="Select the range that best matches your annual income." error={errors.annual_income_band}>
            <div className="input-wrap"><WalletCards /><select value={form.annual_income_band} onChange={(e) => updateField("annual_income_band", e.target.value)}><option value="">Select income band</option><option value="<2L">&lt;2L</option><option value="2-5L">2-5L</option><option value="5-10L">5-10L</option><option value=">10L">&gt;10L</option></select><ChevronDown /></div>
          </Field>
          {apiError && <div className="error-banner"><AlertCircle />{apiError}</div>}
          <div className="success-note"><ShieldCheck /> <strong>All fields are required</strong><span>Please provide accurate information for better assessment.</span></div>
          <button className="btn primary full big" disabled={loading}>
            <Calculator /> {loading ? "Calculating..." : "Calculate Score"}
          </button>
        </form>

        <aside className="panel how-card">
          <img src="/images/assessment-illustration.png" alt="Loan assessment checklist illustration" />
          <h2>How it Works</h2>
          <p>Our smart scoring model analyzes your land, income, and repayment behavior to generate a credit score.</p>
          <div className="how-list">
            <Info icon={<Leaf />} title="Land & Crop" body="Land area and crop type indicate your farming capacity and stability." />
            <Info icon={<ShieldCheck />} title="Repayment History" body="A higher repayment score reflects strong financial discipline." />
            <Info icon={<IndianRupee />} title="Income Band" body="Your annual income band helps assess repayment ability." />
          </div>
          <div className="secure-line"><ShieldCheck /> Your data is secure and confidential.</div>
        </aside>
      </div>
    </AppLayout>
  );
}

function Field({ label, required, help, error, children }) {
  return (
    <label className="field-block">
      <strong>{label} {required && <span>*</span>}</strong>
      <small>{help}</small>
      {children}
      {error && <em className="field-error"><AlertCircle size={16} />{error}</em>}
    </label>
  );
}

function Info({ icon, title, body }) {
  return (
    <article>
      <span>{icon}</span>
      <div><h3>{title}</h3><p>{body}</p></div>
    </article>
  );
}
