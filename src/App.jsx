import { useState } from "react";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [page, setPage] = useState("landing");

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {page === "landing" && <LandingPage onEnter={() => setPage("dashboard")} />}
      {page === "dashboard" && <Dashboard onBack={() => setPage("landing")} />}
    </div>
  );
}
