import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EditProfile.css";

export default function EditProfile({ user, setUser }) {
  const [name, setName] = useState(user?.name || "");
  const navigate = useNavigate();

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name: name.trim(),
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    navigate("/profile");
  };

  return (
    <div className="edit-container">
      <div className="edit-box">

        <h2>Edit Profile</h2>

        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleSave}>
          Save Changes
        </button>

      </div>
    </div>
  );
}