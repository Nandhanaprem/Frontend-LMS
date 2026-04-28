import "../Dashboard/dashboard.css";
import { useNavigate } from "react-router-dom";

export default function InstructorDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container instructor">
      <h1 className="dashboard-title">Instructor Dashboard</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          className="dashboard-btn"
          style={{ background: "#6f42c1" }}
          onClick={() => navigate("/quiz-results")}
        >
          📊 View Students Progress
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>My Courses</h3>
          <p>5 Courses</p>
        </div>

        <div className="dashboard-card">
          <h3>Students</h3>
          <p>80 Students</p>
        </div>

        <div className="dashboard-card">
          <h3>Analytics</h3>
          <p>View Reports</p>
        </div>
      </div>
    </div>
  );
}