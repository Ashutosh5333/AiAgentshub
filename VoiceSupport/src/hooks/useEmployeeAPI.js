import { useState, useEffect, useCallback } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const useEmployeeAPI = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [latestFeedback, setLatestFeedback] = useState([]);
  const [error, setError] = useState(null);


  const fetchLatestFeedback = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/latest-employee-feedback`);
      if (!response.ok) throw new Error("Failed to fetch latest feedback");
      const result = await response.json();
    //    console.log("fetchLatestFeedback result",result)
      // Adjust this based on your API's nested structure (e.g., result.data or result)
    //   setLatestFeedback(result.data || result);
    // PATH: Response -> LatestFeedback -> Feedbacks
    const feedbackArray = result?.response?.LatestFeedback?.Feedback;

    if (feedbackArray && Array.isArray(feedbackArray)) {
      setLatestFeedback(feedbackArray);
    } else {
      setLatestFeedback([]);
    }
    } catch (err) {
      console.error("Error fetching latest:", err);
      setLatestFeedback([]);
    }
  }, []);

  // GET: Fetch/Search employees
  const fetchEmployees = async (searchTerm = "") => {
    if (!searchTerm) return;
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE}/employee-feedback?SearchText=${searchTerm}`,
      );
      if (!response.ok) throw new Error("Failed to fetch employees");
      //   const data = await response.json();
      const result = await response.json();
      if (result.data && result.data.EmpDetails) {
        setEmployees(result.data.EmpDetails);
      } else {
        setEmployees([]);
      }
      //   setEmployees(data);
    } catch (err) {
      setError(err.message);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  // POST: Submit feedback
  const postFeedback = async (feedbackData) => {

     console.log("postFeedback feedbackData====>",feedbackData)
    try {
      const response = await fetch(`${API_BASE}/feedback/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackData),
      });
    //   console.log("postFeedback=====>",response)

      return response.ok;
    } catch (err) {
      console.error("Submission error:", err);
      return false;
    }
  };

  return { employees,latestFeedback, loading, error, fetchEmployees, postFeedback,fetchLatestFeedback };
};
