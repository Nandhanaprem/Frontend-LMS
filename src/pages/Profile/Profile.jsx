import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile({ user }) {
  const navigate = useNavigate();

  if (!user || !user.email) {
    return (
      <div className="no-user">
        <h2>Please login</h2>
      </div>
    );
  }

  const displayName =
    user.name ||
    user.first_name ||
    user.email?.split("@")[0] ||
    "User";

  return (
    <div className="profile-container">

      <div className="profile-card">

        {/* HEADER */}
        <div className="profile-header">
          <h2>{displayName}</h2>
          <p className="role">{user?.role || "student"}</p>
        </div>

        {/* INFO */}
        <div className="profile-info">

          <div className="info-row">
            <span>Name</span>
            <p>{displayName}</p>
          </div>

          <div className="info-row">
            <span>Email</span>
            <p>{user?.email || "-"}</p>
          </div>

          <div className="info-row">
            <span>Role</span>
            <p>{user?.role || "-"}</p>
          </div>

          {/* Show phone ONLY if exists */}
          {user?.phone && (
            <div className="info-row">
              <span>Phone</span>
              <p>{user.phone}</p>
            </div>
          )}

        </div>

        {/* BUTTON */}
        <button
          className="edit-btn"
          onClick={() => navigate("/edit-profile")}
        >
          Edit Profile
        </button>

      </div>

    </div>
  );
}