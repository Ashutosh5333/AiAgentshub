import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Award, Clock, Loader2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import ScreenLoader from "@/Skelton/Loader";

export const LiveCarousel = ({ feedbackList = [] }) => {
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const clockTimer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    // Reset index if list changes to avoid out-of-bounds
    setIndex(0);
    if (feedbackList.length <= 1) return;
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % feedbackList.length),
      8000,
    );
    return () => clearInterval(timer);
  }, [feedbackList.length]);

  // --- SAFETY CHECK 1: Loading State ---
  if (!feedbackList || feedbackList.length === 0) {
    return <ScreenLoader />;
  }

  const current = feedbackList[index];

  return (
    <div className="h-screen w-full bg-[#FCF9F1] flex items-center justify-center p-12 overflow-hidden relative select-none">
      {/* --- AMBIENT GALLERY DECORATION --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-100/30 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-100/30 blur-[150px] rounded-full" />
      </div>

      {/* --- TOP HUD --- */}
      <div className="absolute top-10 left-10 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-amber-100 shadow-sm">
        <Clock className="text-amber-600" size={20} />
        <span className="text-2xl font-black text-slate-800 tracking-tighter tabular-nums">
          {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>

      {/* --- QR CODE --- */}
      <div className="absolute bottom-10 right-10 z-50 flex flex-col items-center gap-3">
        <div className="bg-white p-3 rounded-2xl shadow-xl border border-amber-100">
          <QRCodeSVG
            value={window.location.origin + "/"}
            size={90}
            level={"H"}
            fgColor="#1e293b"
          />
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Scan to Recognize
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current?.FeedbackId || index}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-[85vw] lg:max-w-6xl bg-white p-16 sm:p-24 rounded-[4rem] shadow-[0_60px_120px_-20px_rgba(139,115,82,0.2)] border border-amber-50/50 text-center"
        >
          {/* Safety Check 2: Emoji fallback */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 text-9xl lg:text-[11rem] drop-shadow-2xl">
            {current?.Emoji || "🌟"}
          </div>

          <div className="space-y-10">
            <header className="space-y-3 pt-6">
              <h2 className="text-[clamp(3rem,6vw,6.5rem)] font-[1000] text-slate-900 tracking-tighter leading-none">
                {/* Logic: If E type show name, else show Company */}
                {current?.FeedbackType === "E"
                  ? current?.EmpName
                  : "Accelerated Team"}
              </h2>
              {/* FIXED: Using LocationName or FeedbackType instead of role */}
              <p className="text-sm sm:text-lg text-amber-600 font-black uppercase tracking-[0.5em]">
                {current?.FeedbackType === "E"
                  ? "Individual Recognition"
                  : "General Excellence"}
              </p>
            </header>

            <div className="relative max-w-5xl mx-auto">
              <Quote className="absolute -top-14 -left-10 text-amber-50 w-32 h-32 md:w-56 md:h-56 -z-10" />
              <p className="text-[clamp(1.5rem,3.2vw,2.8rem)] text-slate-700 leading-snug font-bold italic relative z-10 px-6">
                "{current?.Comments}"
              </p>
            </div>

            <footer className="pt-10 flex flex-col items-center">
              <div className="h-1.5 w-20 bg-amber-100 mb-8 rounded-full" />
              <div className="bg-slate-900 px-10 py-5 rounded-[2rem] flex items-center gap-5 shadow-2xl">
                <Award className="text-amber-400" size={28} />
                <div className="text-left">
                  <p className="text-[10px] text-amber-200 font-black uppercase tracking-widest">
                    Submitted By
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-white leading-none tracking-tight">
                    {current?.FeedbackSubmittedClientName ||
                      "Healthcare Partner"}
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* --- PROGRESS BAR --- */}
      <div className="absolute bottom-10 left-10 flex gap-3">
        {feedbackList.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-1000 ${i === index ? "w-20 bg-amber-500 shadow-lg" : "w-4 bg-slate-200"}`}
          />
        ))}
      </div>
    </div>
  );
};
