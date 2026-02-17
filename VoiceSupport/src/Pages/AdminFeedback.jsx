import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Send,
  ChevronDown,
  HeartPulse,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEmployeeAPI } from "@/hooks/useEmployeeAPI";

const CLIENTS = [
  "Hilary Jane Sondik",
  "Marcos Bonafede",
  "Jill Pirvu",
  "Sangita Manish Patel",
  "David Farbman",
  "Ray Berry, Sr",
  "Ray T Berry",
];

const DEFAULT_USER = {
  id: "999",
  name: "Accelerated Team",
  role: "Service Excellence Group",
};

export const AdminFeedback = ({ onFeedbackSubmit }) => {
  const navigate = useNavigate();
  const { employees, loading, fetchEmployees, postFeedback } = useEmployeeAPI();

  const [query, setQuery] = useState("");
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [clientName, setClientName] = useState(CLIENTS[0]);
  const [comment, setComment] = useState("");
  const [emoji, setEmoji] = useState("🌟");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const MIN_CHARS = 10;
  const MAX_CHARS = 100; // New Max limit
  // const isCommentValid = comment.length >= MIN_CHARS;
  // Update validation to check both bounds
  const isCommentValid =
    comment.length >= MIN_CHARS && comment.length <= MAX_CHARS;

  // Debounced search: Wait for user to stop typing before calling API
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query && !selectedEmp) fetchEmployees(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, selectedEmp]);

  // console.log("employees=====>", employees);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isCommentValid) {
      setIsSubmitting(true);
      // const finalRecipient = selectedEmp || DEFAULT_USER;
      const payload = {
        // ...finalRecipient,
        clientName,
        Comments: comment,
        emoji,
        EmpID: selectedEmp ? selectedEmp?.id : 0,
        FeedbackType: selectedEmp ? "E" : "C",
      };

      const success = await postFeedback(payload);

      console.log("success post data =========.", success);

      if (success) {
        onFeedbackSubmit(payload);
        setQuery(""); // Clears search input
        setSelectedEmp(null); // Clears selected employee object
        setComment(""); // Clears the textarea
        setEmoji("🌟"); // Resets emoji to default
        setClientName(CLIENTS[0]); // Resets client dropdown to first option
        alert("Submission Sucessfull");
        // navigate("/voice");
        setIsSubmitting(false);
      } else {
        alert("Submission failed. Please try again.");
        setIsSubmitting(false);
      }
    }
  };

  // console.log("selectedEmp====>", selectedEmp, selectedEmp);

  return (
    <div className="h-screen w-full bg-[#FCF9F1] flex items-center justify-center p-4 md:p-6 overflow-hidden relative select-none font-sans">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[40vw] h-[40vw] bg-amber-100/40 blur-[80px] rounded-full" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[30vw] h-[30vw] bg-indigo-100/30 blur-[80px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-lg max-h-[92vh] bg-white rounded-[2.5rem] shadow-[0_40px_100px_rgba(139,115,82,0.12)] border border-amber-100/50 flex flex-col overflow-hidden"
      >
        <div className="bg-amber-50/40 border-b border-amber-100 p-4 flex justify-between items-center px-8 text-[9px] font-black tracking-[0.2em] uppercase text-amber-800/50">
          <div className="flex items-center gap-2">
            <ShieldCheck size={12} /> HIPAA Secure
          </div>
          <div className="flex items-center gap-2">
            <Activity size={12} /> RCM Excellence
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 scrollbar-hide">
          <header className="text-center">
            <HeartPulse className="mx-auto text-amber-500 mb-2" size={28} />
            <h2 className="text-2xl font-[1000] text-slate-800 tracking-tight leading-none uppercase italic">
              Client <span className="text-amber-600">Voice</span>
            </h2>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Facility Selector */}
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-amber-700 ml-1">
                Client Name
              </label>
              <div className="relative">
                <select
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-sm text-slate-800 font-bold outline-none focus:ring-2 focus:ring-amber-500/20 appearance-none cursor-pointer"
                >
                  {CLIENTS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
              </div>
            </div>

            {/* Employee Search with API Results */}
            <div className="space-y-1 relative">
              <label className="text-[9px] font-black uppercase tracking-widest text-amber-700 ml-1">
                Employee Name / Employee ID (Optional)
              </label>
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search name..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-10 py-3.5 text-sm text-slate-800 font-bold outline-none focus:ring-2 focus:ring-amber-500/20"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedEmp(null);
                  }}
                />
                {loading && (
                  <Loader2
                    className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-amber-500"
                    size={16}
                  />
                )}
              </div>

              <AnimatePresence>
                {query && !selectedEmp && employees.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute z-50 w-full mt-1 bg-white rounded-xl border border-amber-100 shadow-xl max-h-48 overflow-auto"
                  >
                    {employees.map((emp) => (
                      <div
                        key={emp.EmpId}
                        onClick={() => {
                          // Map API fields to your component's expected structure
                          setSelectedEmp({
                            id: emp.EmpId,
                            name: emp.EmpName,
                            role: emp.LocationName, // Using Location as the Role/Sub-text
                          });
                          setQuery(emp.EmpName);
                        }}
                        className="px-4 py-2.5 hover:bg-amber-50 cursor-pointer flex flex-col border-b border-slate-50 last:border-0"
                      >
                        <span className="font-bold text-slate-800 text-xs">{`${emp.EmpName} ${emp.EmpId}`}</span>
                        <span className="text-[8px] text-amber-600 font-black uppercase">
                          {emp.LocationName}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                {["🌟", "🚀", "🏆", "🙌", "💯"].map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setEmoji(em)}
                    className={`text-xl p-2 rounded-lg transition-all ${emoji === em ? "bg-white shadow-sm border border-amber-100 scale-110" : "opacity-30 hover:opacity-100"}`}
                  >
                    {em}
                  </button>
                ))}
              </div>

              <div className="relative">
                <textarea
                  className={`w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 h-28 text-sm text-slate-800 font-medium outline-none transition-all resize-none ${
                    isCommentValid
                      ? "focus:ring-green-500/20"
                      : "focus:ring-amber-500/20"
                  }`}
                  placeholder={
                    selectedEmp
                      ? `What makes ${selectedEmp.name} stand out?`
                      : "Recognizing the Accelerated Team..."
                  }
                  required
                  maxLength={MAX_CHARS} // Physical block at 100 chars
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />

                {/* Updated character counter UI */}
                <div
                  className={`absolute bottom-3 right-4 flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-black transition-colors ${
                    isCommentValid
                      ? "text-green-600 bg-green-50"
                      : comment.length > MAX_CHARS
                        ? "text-red-500 bg-red-50"
                        : "text-amber-500 bg-amber-50"
                  }`}
                >
                  {isCommentValid ? <CheckCircle2 size={10} /> : null}
                  {comment.length} / {MAX_CHARS}
                </div>
              </div>

              <button
                disabled={isSubmitting || !isCommentValid}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px] font-black shadow-lg shadow-slate-200 ${isCommentValid ? "bg-slate-900 text-white cursor-pointer" : "bg-slate-100 text-slate-300 cursor-not-allowed"}`}
              >
                {isSubmitting ? "Syncing..." : "Publish Appreciation"}
                {!isSubmitting && <Send size={14} />}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
