import React, { useState, useEffect } from "react";
import { AdminFeedback } from "./AdminFeedback";
import { LiveCarousel } from "./LiveCarousel";

// --- FAKE DATA FOR TESTING ---
const MOCK_RECOGNITIONS = [
  {
    id: "101",
    name: "Sarah Jenkins",
    role: "Senior UX Designer",
    clientName: "James Harrison (CEO)",
    comment:
      "Sarah's attention to detail on the new dashboard project was incredible. She truly put the user first!",
    emoji: "🌟",
    timestamp: 1710000000001,
  },
  {
    id: "102",
    name: "Michael Chen",
    role: "Full Stack Engineer",
    clientName: "Linda Wu (Director)",
    comment:
      "Michael solved a critical server issue in record time. His technical depth is a huge asset to this team.",
    emoji: "🚀",
    timestamp: 1710000000002,
  },
  {
    id: "103",
    name: "Amara Okafor",
    role: "Product Manager",
    clientName: "Linda Wu (Director)",
    comment:
      "Exceptional leadership during the Q1 planning phase. Amara kept everyone aligned and motivated.",
    emoji: "🏆",
    timestamp: 1710000000003,
  },
];

// --- MOCK DATA ---
const INITIAL_EMPLOYEES = [
  { id: "101", name: "Sarah Jenkins", role: "Senior UX Designer" },
  { id: "102", name: "Michael Chen", role: "Full Stack Engineer" },
  { id: "103", name: "Amara Okafor", role: "Product Manager" },
  { id: "104", name: "David Wilson", role: "DevOps Architect" },
];

const MainPage = () => {
  const [view, setView] = useState("admin"); // 'admin' or 'display'
  const [feedbackList, setFeedbackList] = useState(MOCK_RECOGNITIONS);

  const addFeedback = (entry) => {
    const newEntry = { ...entry, timestamp: Date.now() };
    setFeedbackList((prev) => [newEntry, ...prev]);
  };

  console.log("feedbackList======>", feedbackList);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation for Demo Purposes */}
      <nav className="fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => setView("admin")}
          className={`px-4 py-2 rounded-full text-sm font-bold transition ${view === "admin" ? "bg-indigo-600 text-white shadow-lg" : "bg-white text-slate-600"}`}
        >
          Admin Input
        </button>
        <button
          onClick={() => setView("display")}
          className={`px-4 py-2 rounded-full text-sm font-bold transition ${view === "display" ? "bg-indigo-600 text-white shadow-lg" : "bg-white text-slate-600"}`}
        >
          Live Display
        </button>
      </nav>

      {view === "admin" ? (
        <AdminFeedback
          employees={INITIAL_EMPLOYEES}
          onFeedbackSubmit={addFeedback}
        />
      ) : (
        <LiveCarousel feedback={feedbackList} />
      )}
    </div>
  );
};

export default MainPage;
