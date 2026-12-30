import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BACKEND_URL from "../../config";
import "./AddCourse.css";

export default function AddCourse() {
  const [form, setForm] = useState({
    title: "",
    level: "A1",
    category: "General",
    description: "",
    is_paid: false,
    price: 0,
  });

  const token = localStorage.getItem("access_token");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };



const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Submitting form:", form);

  try {
    await axios.post(`${BACKEND_URL}/api/courses/`, form, {
      headers: { Authorization: `Bearer ${token}` },
    });

    alert("Course added successfully ✅");
    navigate("/courses");
  } catch (err) {
    console.error(err.response?.data);
    alert(JSON.stringify(err.response?.data || "Error"));
  }
};


  return (
    <div className="form-wrapper">
      <form className="course-form" onSubmit={handleSubmit}>
        <h2>Add Course</h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="level"
          placeholder="Level"
          value={form.level}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        {/* PAID OPTION */}
        <label className="paid-checkbox">
          <input
            type="checkbox"
            name="is_paid"
            checked={form.is_paid}
            onChange={handleChange}
          />
          Paid Course
        </label>

        {/* PRICE */}
        {form.is_paid && (
          <input
            className="price-input"
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
          />
        )}

        <button type="submit">Create Course</button>
      </form>
    </div>
  );
}