import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CourseForm from "../../components/CourseForm";
import "./AddCourse.css";
import BACKEND_URL from "../../config";

export default function AddCourse() {
  const [form, setForm] = useState({
    title: "",
    level: "A1",          // ✅ default value
    category: "General",  // ✅ FIXED (not empty)
    description: "",
  });

  const token = localStorage.getItem("access_token");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${BACKEND_URL}/api/courses/`,
        {
          ...form,
          type: "regular",   // ✅ REQUIRED field
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Course added!");
      navigate("/courses");

    } catch (err) {
      console.error("❌ Add course error:", err.response?.data);

      // ✅ Show actual backend error
      alert(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Error adding course ❌"
      );
    }
  };

  return (
    <CourseForm
      form={form}
      setForm={setForm}
      onSubmit={handleSubmit}
      title="Add Course"
    />
  );
}