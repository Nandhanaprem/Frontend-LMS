import "../Dashboard/dashboard.css";

export default function StudentDashboard() {
  return (
    <div className="dashboard-container student">
      <h1 className="dashboard-title">Student Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Progress</h3>
          <p>Keep Learning 🚀</p>
        </div>

        <div className="dashboard-card">
          <h3>Lessons</h3>
          <p>12 Completed</p>
        </div>

        <div className="dashboard-card">
          <h3>Next Quiz</h3>
          <p>Available</p>
        </div>
      </div>
    </div>
  );
}