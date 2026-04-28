import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./LessonCard.css";
import LessonForm from "./LessonForm";

export default function LessonCard({ lesson, onUpdate }) {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(lesson.title);

  const token = localStorage.getItem("access_token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleUpdate = async () => {
    try {
      await axios.patch(
        `${BACKEND_URL}/api/lessons/${lesson.id}/`,
        { title },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditing(false);
      onUpdate?.();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      if (!window.confirm("Delete this lesson?")) return;

      await axios.delete(
        `${BACKEND_URL}/api/lessons/${lesson.id}/`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onUpdate?.();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="lesson-card"
      onClick={() =>
        !editing &&
        navigate(`/courses/${lesson.course}/lessons/${lesson.id}`)
      }
    >
      {editing ? (
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <h3>{lesson.title}</h3>
      )}

      {(user?.role === "admin" || user?.role === "instructor") && (
        <div className="lesson-actions">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setEditing(!editing);
            }}
          >
            {editing ? "Cancel" : "Edit"}
          </button>

          {editing && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleUpdate();
              }}
            >
              Save
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}