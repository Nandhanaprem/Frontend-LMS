import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./AddCourse.css";

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const courseData = location.state?.course;

  const token = localStorage.getItem("access_token");

  const [form, setForm] = useState({
    title: "",
    category: "",
    level: "",
    description: "",
    is_paid: false,
    price: 0,
  });

  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        let data = courseData;

        if (!data) {
          const res = await axios.get(
            `${BACKEND_URL}/api/courses/${id}/`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );

          data = res.data;
        }

        setForm({
          title: data.title || "",
          category: data.category || "",
          level: data.level || "",
          description: data.description || "",
          is_paid: data.is_paid || false,
          price: data.price || 0,
        });

        setLessons(data.lessons || []);
      } catch (err) {
        console.error("Fetch course error:", err);
      }
    };

    fetchCourse();
  }, [id, token, courseData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.patch(
        `${BACKEND_URL}/api/courses/${id}/`,
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Course updated successfully ✅");
      navigate("/courses");
    } catch (err) {
      console.error("Update course error:", err.response?.data);
      alert("Error updating course ❌");
    }
  };

  return (
    <div className="form-wrapper">
      <form className="course-form" onSubmit={handleSubmit}>
        <h2>Edit Course</h2>

        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Course Title"
        />

        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
        />

        <input
          type="text"
          name="level"
          value={form.level}
          onChange={handleChange}
          placeholder="Level"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
        />

        {/* PAID CHECKBOX */}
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
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
          />
        )}

        <button type="submit">Update Course</button>
      </form>

      {/* LESSONS */}
      <div className="course-lessons">
        <h3>Lessons</h3>

        {lessons.length === 0 ? (
          <p>No lessons added yet.</p>
        ) : (
          <ul>
            {lessons.map((lesson) => (
              <li key={lesson.id}>{lesson.title}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}