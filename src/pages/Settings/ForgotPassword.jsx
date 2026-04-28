import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "",
    otp: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ STEP 1 → SEND OTP
  const sendOtp = async () => {
    if (!form.email) {
      alert("Enter email first");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/api/send-otp/`, {
        email: form.email,
      });

      alert("OTP sent to your email");
      setStep(2);
    } catch (err) {
      alert(err.response?.data?.error || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  // ✅ STEP 2 → VERIFY OTP
  const verifyOtp = async () => {
    if (!form.otp) {
      alert("Enter OTP");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/api/verify-otp/`, {
        email: form.email,
        otp: form.otp,
      });

      alert("OTP verified");
      setStep(3);
    } catch (err) {
      alert("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // ✅ STEP 3 → RESET PASSWORD
  const resetPassword = async () => {
    if (!form.password) {
      alert("Enter new password");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/api/reset-password/`, {
        email: form.email,
        password: form.password,
      });

      alert("Password updated successfully");

      // 🔥 redirect to login
      navigate("/login");

    } catch (err) {
      alert("Error resetting password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-box">
        <h2>Forgot Password</h2>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
            />
            <button onClick={sendOtp} disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
            />
            <button onClick={verifyOtp} disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={sendOtp}
              className="resend-btn"
              disabled={loading}
            >
              Resend OTP
            </button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <input
              type="password"
              name="password"
              placeholder="Enter new password"
              value={form.password}
              onChange={handleChange}
            />
            <button onClick={resetPassword} disabled={loading}>
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}