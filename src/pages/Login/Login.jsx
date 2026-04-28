import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";
import BACKEND_URL from "../../config";

function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(`${BACKEND_URL}/api/token/`, {
      username: form.email.trim(),
      password: form.password,
    });

    const accessToken = res.data.access;
    const refreshToken = res.data.refresh;

    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("refresh_token", refreshToken);

    // decode JWT
    const base64Url = accessToken.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(window.atob(base64));

    const user = {
      id: payload.user_id,
      email: payload.email || form.email.trim(),
      name:
        payload.name ||
        payload.first_name ||
        payload.email?.split("@")[0] ||
        "User",
      role:
        payload.role ||
        (payload.is_superuser ? "admin" : "student"),
    };

    // ✅ IMPORTANT FIX
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("role", user.role); // 🔥 ADD THIS

    setUser(user);

    // navigation
    if (user.role === "admin") {
      navigate("/dashboard");
    } else if (user.role === "instructor") {
      navigate("/dashboard");
    } else {
      navigate("/");
    }

  } catch (err) {
    console.error(err.response?.data || err.message);

    if (err.response?.data?.detail) {
      alert(err.response.data.detail);
    } else {
      alert("Invalid email or password");
    }
  }
};

  return (
    <div className="login-page">
      <h1>German LMS</h1>

      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>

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

        <button type="submit">Login</button>

          <div className="auth-links">
        <p onClick={() => navigate("/forgot-password")} className="link">
          Forgot Password?
        </p>
        <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>

      </form>
      </div>

      
  );
}

export default Login;