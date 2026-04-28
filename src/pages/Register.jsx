import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Register.css";
import BACKEND_URL from "../config";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ❌ remove full clear (causes bugs)
    localStorage.removeItem("user");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    if (form.password !== form.confirmPassword) {
      return alert("Passwords do not match");
    }

    try {
      // 1️⃣ REGISTER USER
      await axios.post(`${BACKEND_URL}/api/register/`, {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password.trim(),
      });

      // 2️⃣ AUTO LOGIN (after register)
      const loginRes = await axios.post(`${BACKEND_URL}/api/token/`, {
        username: form.email.trim(),
        password: form.password.trim(),
      });

      const accessToken = loginRes.data.access;
      const refreshToken = loginRes.data.refresh;

      localStorage.setItem("access_token", accessToken);
      localStorage.setItem("refresh_token", refreshToken);

      // 3️⃣ decode token safely
      const base64Payload = accessToken.split(".")[1];
      const payload = JSON.parse(atob(base64Payload));

      // 4️⃣ user object
      const user = {
        id: payload.user_id,
        name: form.name.trim(),
        email: form.email.trim(),
        role: payload.role || "student",
      };

      localStorage.setItem("user", JSON.stringify(user));

      // ❗ optional: keep or remove based on your design
      // setUser(user);  (ONLY if you pass setUser)

      // 5️⃣ IMPORTANT FIX: go to login page (as you wanted)
      navigate("/login");

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="register-page">
      <h1>Welcome to German LMS 🇩🇪</h1>

      <form onSubmit={handleSubmit} className="login-form">
        <h2>Student Registration</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
}