import { useNavigate } from "react-router-dom";
import "./Settings.css";

export default function Settings({ theme, setTheme }) {
  const navigate = useNavigate();

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleMyProgress = () => {
    const role = localStorage.getItem("role");

    // 🚫 BLOCK instructor/admin
    if (role !== "student") {
      alert("🚫 Only students can view their progress.");
      return; // stay on same page
    }

    // ✅ student allowed
    navigate("/my-progress");
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>⚙️ Settings</h2>
        <p>Manage your account and preferences</p>
      </div>

      <div className="settings-container">

        <div
          className="settings-card primary"
          onClick={() => navigate("/forgot-password")}
        >
          <h3>🔒 Change Password</h3>
          <p>Reset your password using email & OTP</p>
        </div>

        {/* ✅ MY PROGRESS (ROLE CONTROL HERE) */}
        <div className="settings-card" onClick={handleMyProgress}>
          <h3>📊 My Progress</h3>
          <p>Track your learning progress</p>
        </div>

        <div
          className="settings-card"
          onClick={() => navigate("/edit-profile")}
        >
          <h3>✏️ Edit Profile</h3>
          <p>Update your personal info</p>
        </div>

        {/* DARK MODE */}
        <div className="settings-card" onClick={toggleTheme}>
          <h3>🌙 Theme</h3>
          <p>
            Current: <b>{theme}</b> (click to toggle)
          </p>
        </div>

      </div>
    </div>
  );
}