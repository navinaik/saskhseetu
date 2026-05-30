import axios from "axios";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(
  /\/$/,
  ""
);

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function scoreAssessment(payload) {
  const { data } = await api.post("/score/", payload);
  return data;
}

export async function getAssessments() {
  const { data } = await api.get("/assessments/");
  return data;
}

export async function getAssessment(requestId) {
  const { data } = await api.get(`/assessments/${requestId}/`);
  return data;
}

export function getApiError(error) {
  if (error.response?.data) {
    const data = error.response.data;
    if (typeof data === "string") return data;
    return Object.entries(data)
      .map(([field, messages]) => {
        const value = Array.isArray(messages) ? messages.join(" ") : String(messages);
        return `${field}: ${value}`;
      })
      .join(" ");
  }
  return "Unable to reach the scoring service. Please check that the backend is running.";
}
