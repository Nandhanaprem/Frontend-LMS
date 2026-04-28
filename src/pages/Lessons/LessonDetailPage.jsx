import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import ModuleForm from "./ModuleForm";
import ModuleCard from "./ModuleCard";
import "./LessonDetail.css";
import BACKEND_URL from "../../config";

export default function LessonDetailPage() {
  const { lessonId } = useParams();

  const [lesson, setLesson] = useState(null);
  const [editingLesson, setEditingLesson] = useState(false);
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonDesc, setLessonDesc] = useState("");

  const token = localStorage.getItem("access_token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [completedSent, setCompletedSent] = useState(false);

  const fetchLesson = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/lessons/${lessonId}/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setLesson(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (lessonId) fetchLesson();
  }, [lessonId]);

  const addModule = async (formData) => {
    try {
      await axios.post(
        `${BACKEND_URL}/api/modules/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      fetchLesson();
    } catch (err) {
      console.error("ADD MODULE ERROR:", err.response?.data || err.message);
      alert("Failed to add module");
    }
  };

  const markComplete = async () => {
    if (completedSent) return;

    try {
      await axios.post(
        `${BACKEND_URL}/api/lesson-progress/`,
        {
          lesson: Number(lessonId),
          is_completed: true,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setCompletedSent(true);
      window.dispatchEvent(new Event("progressUpdated"));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!lessonId) return;

    const timer = setTimeout(() => {
      markComplete();
    }, 10000);

    return () => clearTimeout(timer);
  }, [lessonId]);

  const handleLessonUpdate = async () => {
    try {
      await axios.patch(
        `${BACKEND_URL}/api/lessons/${lessonId}/`,
        {
          title: lessonTitle,
          description: lessonDesc,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEditingLesson(false);
      fetchLesson();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="lesson-detail">

      <div className="lesson-header">
        {editingLesson ? (
          <>
            <input
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
            />

            <textarea
              value={lessonDesc}
              onChange={(e) => setLessonDesc(e.target.value)}
            />

            <button onClick={handleLessonUpdate}>Save</button>
          </>
        ) : (
          <>
            <h2>{lesson?.title}</h2>
            <p>{lesson?.description}</p>
          </>
        )}

        {(user?.role === "admin" || user?.role === "instructor") && (
          <button onClick={() => setEditingLesson(!editingLesson)}>
            {editingLesson ? "Cancel" : "Edit Lesson"}
          </button>
        )}
      </div>

      <div className="modules-container">
        {lesson?.modules?.length ? (
          lesson.modules.map((mod) => (
            <ModuleCard
              key={mod.id}
              mod={mod}
              token={token}
              user={user}
              refresh={fetchLesson}
            />
          ))
        ) : (
          <p>No modules yet</p>
        )}
      </div>

      {(user?.role === "admin" || user?.role === "instructor") && lesson && (
        <ModuleForm lessonId={lesson.id} onAdd={addModule} />
      )}
    </div>
  );
}