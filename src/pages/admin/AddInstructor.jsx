// src/pages/AddInstructor.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddInstructor.css"; 
import BACKEND_URL from "../../config";

const AddInstructor = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Redirect non-admins
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "admin") {
      navigate("/"); // redirect if not admin
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const token = localStorage.getItem("access_token"); // Correct token key

      const response = await axios.post(
         `${BACKEND_URL}/api/create-instructor/`,
        { name, email, password },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setMessage(response.data.message || "Instructor created successfully!");
      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.error || "Something went wrong!");
      } else {
        setMessage("Something went wrong!");
      }
    }
  };

  return (
    <div className="add-instructor-page">
      <div className="instructor-form">
        <h2>Add New Instructor</h2>
        <p>Only Admin can create instructors</p>

        {message && <div className="message">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Add Instructor</button>
        </form>
      </div>
    </div>
  );
};

export default AddInstructor;