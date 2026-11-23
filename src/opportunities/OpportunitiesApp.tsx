import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ParentsPage from "./components/ParentsPage";
import StudentsPage from "./components/StudentsPage";
import FAQsPage from "./components/FAQsPage";

export default function OpportunitiesApp() {
  return (
    <Routes>
      <Route path="/" element={<ParentsPage />} />
      <Route path="/parents/" element={<ParentsPage />} />
      <Route path="/parents" element={<ParentsPage />} />
      <Route path="/students/" element={<StudentsPage />} />
      <Route path="/students" element={<StudentsPage />} />
      <Route path="/faqs/" element={<FAQsPage />} />
      <Route path="/faqs" element={<FAQsPage />} />
      <Route path="*" element={<Navigate to="/opportunities/parents/" replace />} />
    </Routes>
  );
}

