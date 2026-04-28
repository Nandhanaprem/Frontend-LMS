import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import BACKEND_URL from "../../config";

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
  });
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        if (courseData) {
          setForm({
            title: courseData.title || "",
            category: courseData.category || "",
            level: courseData.level || "",
            description: courseData.description || "",
          });
          setLessons(courseData.lessons || []);
        } else {
          const res = await axios.get(`${BACKEND_URL}/api/courses/${id}/`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setForm({
            title: res.data.title || "",
            category: res.data.category || "",
            level: res.data.level || "",
            description: res.data.description || "",
          });
          setLessons(res.data.lessons || []);
        }
      } catch (err) {
        console.error("Fetch course error:", err);
      }
    };
    fetchCourse();
  }, [id, token, courseData]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`${BACKEND_URL}/api/courses/${id}/`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Course updated successfully ✅");
      navigate("/courses");
    } catch (err) {
      console.error("Update course error:", err);
      alert("Error updating course ❌");
    }
  };

  return (
    <div className="edit-course-page">
      <h2>Edit Course</h2>
      <form className="course-form" onSubmit={handleSubmit}>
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
          placeholder="Level (e.g., A1, B2)"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Course Description"
        />
        <button type="submit">Update Course</button>
      </form>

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