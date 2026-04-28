import { useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./LessonForm.css";

export default function LessonForm({ courseId, token, refresh }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;
    setSubmitting(true);

    try {
      await axios.post(
        `${BACKEND_URL}/api/lessons/`,
        {
          title: form.title,
          description: form.description,
          course: courseId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setForm({ title: "", description: "" });

      if (refresh) refresh();
    } catch (err) {
      console.error(err);
      alert("Failed to create lesson");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-wrapper"> {/* ✅ WRAPPER ADDED */}
      <form className="lesson-form" onSubmit={handleSubmit}>
        <h3>Add Lesson</h3>

        <input
          type="text"
          placeholder="Lesson Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create Lesson"}
        </button>
      </form>
    </div>
  );
}