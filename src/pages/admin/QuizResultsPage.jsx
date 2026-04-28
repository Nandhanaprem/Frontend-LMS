import { useEffect, useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";

export default function QuizResultsPage({ user }) {
  const [results, setResults] = useState([]);
  const token = localStorage.getItem("access_token");

  const isAllowed =
    user?.role === "admin" || user?.role === "instructor";

  useEffect(() => {
    if (!isAllowed) return;

    axios
      .get(`${BACKEND_URL}/api/quiz-results/`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setResults(res.data))
      .catch((err) => console.log(err));
  }, [isAllowed]);

  if (!isAllowed) return <h3>Access Denied</h3>;

  const grouped = {};
  results.forEach((r) => {
    if (!grouped[r.username]) grouped[r.username] = [];
    grouped[r.username].push(r);
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>📊 Student Progress</h2>

      {Object.entries(grouped).map(([student, attempts]) => (
        <div key={student} className="dashboard-card" style={{ marginBottom: "20px" }}>
          <h3>👤 {student}</h3>

          <div className="result-grid">
            {attempts.map((r, i) => {
              const percent = (r.score / r.total) * 100;

              return (
                <div key={i} className="result-card">
                  <p><b>Module:</b> {r.module_title}</p>
                  <p><b>Score:</b> {r.score}/{r.total}</p>
                  <p><b>Status:</b> {percent.toFixed(1)}%</p>
                  <p><b>Attempt:</b> {r.attempt}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}