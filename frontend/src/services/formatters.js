import { demoAssessments } from "../data/mockData";

export function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function getStatus(score) {
  if (score >= 70) return "Approved";
  if (score >= 50) return "Review";
  return "Risky";
}

export function getRisk(score) {
  if (score >= 75) return "Low Risk";
  if (score >= 50) return "Medium Risk";
  return "High Risk";
}

export function getScoreLabel(score) {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Average";
  return "Risky";
}

export function getApprovedLimit(annualIncomeBand, score) {
  const base = {
    "<2L": 75000,
    "2-5L": 150000,
    "5-10L": 250000,
    ">10L": 500000,
  }[annualIncomeBand || "5-10L"];
  const multiplier = score >= 80 ? 1 : score >= 60 ? 0.85 : score >= 45 ? 0.55 : 0.25;
  return Math.round(base * multiplier);
}

export function getInterestRate(score) {
  if (score >= 80) return "11.25%";
  if (score >= 60) return "13.50%";
  if (score >= 45) return "16.25%";
  return "19.75%";
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function mergeAssessments(apiAssessments) {
  if (!Array.isArray(apiAssessments) || apiAssessments.length === 0) {
    return demoAssessments;
  }
  return [...apiAssessments, ...demoAssessments];
}

export function findAssessment(requestId, assessments = demoAssessments) {
  return (
    assessments.find((item) => String(item.request_id) === String(requestId)) ||
    demoAssessments[0]
  );
}
