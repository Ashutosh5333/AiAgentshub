import { useEmployeeAPI } from "@/hooks/useEmployeeAPI";
import { AdminFeedback } from "@/Pages/AdminFeedback";
import { LiveCarousel } from "@/Pages/LiveCarousel";
import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const MOCK_RECOGNITIONS = [
  {
    id: "101",
    name: "Sarah Jenkins",
    role: "Senior UX Designer",
    clientName: "James Harrison (CEO)",
    comment: "Sarah's attention to detail on the new dashboard project was incredible. She truly put the user first!",
    emoji: "🌟",
    timestamp: 1710000000001
  },
  {
    id: "102",
    name: "Michael Chen",
    role: "Full Stack Engineer",
    clientName: "Linda Wu (Director)",
    comment: "Michael solved a critical server issue in record time. His technical depth is a huge asset to this team.",
    emoji: "🚀",
    timestamp: 1710000000002
  },
  {
    id: "103",
    name: "Amara Okafor",
    role: "Product Manager",
    clientName: "Linda Wu (Director)",
    comment: "Exceptional leadership during the Q1 planning phase. Amara kept everyone aligned and motivated.",
    emoji: "🏆",
    timestamp: 1710000000003
  }
];


const MainRoute = () => {
const [feedbackList, setFeedbackList] = useState(MOCK_RECOGNITIONS);
const { latestFeedback, fetchLatestFeedback } = useEmployeeAPI();

 console.log("latestFeedback====>",latestFeedback)

  // Load the feedback from DB when the app starts
  useEffect(() => {
    fetchLatestFeedback();
  }, [fetchLatestFeedback]);

  const addFeedback = (newEntry) => {
    // Add new feedback to the top of the list
    // setFeedbackList((prev) => [{ ...newEntry, timestamp: Date.now() }, ...prev]);
    // When a user submits, we re-fetch from the server to get the updated list
    fetchLatestFeedback();
  };


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminFeedback onFeedbackSubmit={addFeedback} />} />
          <Route
            path="/voice"
            element={<LiveCarousel
                 feedbackList={latestFeedback} 
                //  feedbackList={feedbackList} 

                // feedback={feedbackList}
                 />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default MainRoute;
