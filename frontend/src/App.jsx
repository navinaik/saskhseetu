import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import Analytics from "./pages/Analytics.jsx";
import AssessmentDetails from "./pages/AssessmentDetails.jsx";
import AssessmentResult from "./pages/AssessmentResult.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import History from "./pages/History.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import NewAssessment from "./pages/NewAssessment.jsx";
import Settings from "./pages/Settings.jsx";
import Signup from "./pages/Signup.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/new-assessment" element={<NewAssessment />} />
        <Route path="/results/:requestId" element={<AssessmentResult />} />
        <Route path="/history" element={<History />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/assessment/:requestId" element={<AssessmentDetails />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
