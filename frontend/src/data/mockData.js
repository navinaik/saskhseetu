export const demoAssessments = [
  {
    request_id: "req-2025-05-31-00124",
    land_area_acres: "6.80",
    crop_type: "Wheat",
    repayment_history_score: "86.00",
    annual_income_band: "5-10L",
    score: 97,
    reason_codes: ["good_repayment", "large_landholding", "mid_income_band"],
    timestamp: "2025-05-31T10:24:00+05:30",
  },
  {
    request_id: "req-2025-05-31-00118",
    land_area_acres: "3.20",
    crop_type: "Sugarcane",
    repayment_history_score: "74.00",
    annual_income_band: "2-5L",
    score: 74,
    reason_codes: ["average_repayment", "medium_landholding", "low_mid_income_band"],
    timestamp: "2025-05-31T09:12:00+05:30",
  },
  {
    request_id: "req-2025-05-30-00097",
    land_area_acres: "1.40",
    crop_type: "Paddy",
    repayment_history_score: "63.00",
    annual_income_band: "<2L",
    score: 55,
    reason_codes: ["average_repayment", "small_landholding", "low_income_band"],
    timestamp: "2025-05-30T16:45:00+05:30",
  },
  {
    request_id: "req-2025-05-30-00081",
    land_area_acres: "1.10",
    crop_type: "Cotton",
    repayment_history_score: "42.00",
    annual_income_band: "<2L",
    score: 30,
    reason_codes: ["poor_repayment", "small_landholding", "low_income_band"],
    timestamp: "2025-05-30T11:32:00+05:30",
  },
  {
    request_id: "req-2025-05-29-00073",
    land_area_acres: "8.20",
    crop_type: "Chickpea",
    repayment_history_score: "91.00",
    annual_income_band: ">10L",
    score: 100,
    reason_codes: ["good_repayment", "large_landholding", "high_income_band"],
    timestamp: "2025-05-29T15:21:00+05:30",
  },
  {
    request_id: "req-2025-05-29-00061",
    land_area_acres: "2.30",
    crop_type: "Maize",
    repayment_history_score: "58.00",
    annual_income_band: "2-5L",
    score: 74,
    reason_codes: ["average_repayment", "medium_landholding", "low_mid_income_band"],
    timestamp: "2025-05-29T09:08:00+05:30",
  },
  {
    request_id: "req-2025-05-28-00048",
    land_area_acres: "1.80",
    crop_type: "Paddy",
    repayment_history_score: "49.00",
    annual_income_band: "2-5L",
    score: 39,
    reason_codes: ["poor_repayment", "small_landholding", "low_mid_income_band"],
    timestamp: "2025-05-28T18:35:00+05:30",
  },
  {
    request_id: "req-2025-05-28-00039",
    land_area_acres: "5.00",
    crop_type: "Wheat",
    repayment_history_score: "76.00",
    annual_income_band: "5-10L",
    score: 77,
    reason_codes: ["average_repayment", "medium_landholding", "mid_income_band"],
    timestamp: "2025-05-28T11:15:00+05:30",
  },
  {
    request_id: "req-2025-05-27-00028",
    land_area_acres: "2.80",
    crop_type: "Sugarcane",
    repayment_history_score: "66.00",
    annual_income_band: "2-5L",
    score: 74,
    reason_codes: ["average_repayment", "medium_landholding", "low_mid_income_band"],
    timestamp: "2025-05-27T14:44:00+05:30",
  },
  {
    request_id: "req-2025-05-27-00017",
    land_area_acres: "0.90",
    crop_type: "Cotton",
    repayment_history_score: "38.00",
    annual_income_band: "<2L",
    score: 30,
    reason_codes: ["poor_repayment", "small_landholding", "low_income_band"],
    timestamp: "2025-05-27T09:30:00+05:30",
  },
];

export const trendData = [
  { month: "Dec", score: 44, assessments: 120 },
  { month: "Jan", score: 58, assessments: 180 },
  { month: "Feb", score: 49, assessments: 148 },
  { month: "Mar", score: 64, assessments: 220 },
  { month: "Apr", score: 75, assessments: 270 },
  { month: "May", score: 80, assessments: 310 },
];

export const analyticsTrend = [
  { day: "May 01", assessments: 18, average: 78 },
  { day: "May 06", assessments: 25, average: 70 },
  { day: "May 11", assessments: 20, average: 74 },
  { day: "May 16", assessments: 62, average: 79 },
  { day: "May 21", assessments: 58, average: 71 },
  { day: "May 26", assessments: 95, average: 82 },
  { day: "May 31", assessments: 61, average: 86 },
];

export const cropBreakdown = [
  { crop: "Wheat", assessments: 320, share: "25.6%" },
  { crop: "Paddy", assessments: 280, share: "22.4%" },
  { crop: "Cotton", assessments: 210, share: "16.8%" },
  { crop: "Maize", assessments: 160, share: "12.8%" },
  { crop: "Sugarcane", assessments: 120, share: "9.6%" },
];

export const incomeBands = [
  { band: "< 2 L", value: 10 },
  { band: "2 - 5 L", value: 18 },
  { band: "5 - 10 L", value: 28 },
  { band: "10 - 20 L", value: 25 },
  { band: "> 20 L", value: 19 },
];

export const riskDistribution = [
  { name: "Excellent (80-100)", value: 298, color: "#008d3f" },
  { name: "Good (60-80)", value: 450, color: "#39b763" },
  { name: "Average (40-60)", value: 320, color: "#f5b20a" },
  { name: "Poor (20-40)", value: 130, color: "#ff5b45" },
  { name: "High Risk (0-20)", value: 50, color: "#b91019" },
];

export const reasonCopy = {
  good_repayment: {
    title: "Good Repayment History",
    description: "Consistent on-time loan repayments positively impact the score.",
  },
  average_repayment: {
    title: "Average Repayment History",
    description: "Repayment behavior is acceptable but leaves room for improvement.",
  },
  poor_repayment: {
    title: "Poor Repayment History",
    description: "Late or inconsistent repayments reduce credit confidence.",
  },
  large_landholding: {
    title: "Large Landholding",
    description: "Higher cultivable land area indicates stronger farming capacity.",
  },
  medium_landholding: {
    title: "Medium Landholding",
    description: "Moderate land area supports stable seasonal production.",
  },
  small_landholding: {
    title: "Small Landholding",
    description: "Limited land area can constrain production and repayment capacity.",
  },
  high_income_band: {
    title: "High Income Band",
    description: "Declared income indicates strong repayment capacity.",
  },
  mid_income_band: {
    title: "Mid Income Band",
    description: "Income is stable and aligned with the requested credit profile.",
  },
  low_mid_income_band: {
    title: "Moderate Income Band",
    description: "Income supports credit access with a measured loan size.",
  },
  low_income_band: {
    title: "Low Income Band",
    description: "Lower income band increases repayment sensitivity.",
  },
};
