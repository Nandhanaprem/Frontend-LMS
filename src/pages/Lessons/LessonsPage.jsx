import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import LessonForm from "./LessonForm";
import LessonCard from "./LessonCard";
import BACKEND_URL from "../../config";
import RatingStars from "../../components/Rating/RatingStars";
import "./LessonsPage.css";

export default function LessonsPage({ user }) {
  const { id } = useParams();

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  const [completedLessons, setCompletedLessons] = useState(0);
  const [showRating, setShowRating] = useState(false);

  const token = localStorage.getItem("access_token");

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/lessons/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setLessons(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= PROGRESS =================
  const fetchProgress = async (lessonData) => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/lesson-progress/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const courseId = Number(id);

      const courseLessons = lessonData.filter(
        (l) => Number(l.course) === courseId
      );

      const completed = res.data.filter((p) =>
        p.is_completed &&
        courseLessons.some((l) => Number(l.id) === Number(p.lesson))
      );

      setCompletedLessons(completed.length);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= INIT =================
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (lessons.length) fetchProgress(lessons);
  }, [lessons]);

  // ================= REAL-TIME UPDATE =================
  useEffect(() => {
    const handler = () => {
      fetchProgress(lessons);
    };

    window.addEventListener("progressUpdated", handler);

    return () => {
      window.removeEventListener("progressUpdated", handler);
    };
  }, [lessons]);

  // ================= RATING LOGIC =================
  useEffect(() => {
    const cycle = Math.floor(completedLessons / 3);
    const stored = Number(localStorage.getItem(`review_cycle_${id}`)) || 0;

    if (completedLessons >= 3 && cycle > stored) {
      setShowRating(true);
    }
  }, [completedLessons, id]);

  const handleCloseRating = () => {
    const cycle = Math.floor(completedLessons / 3);
    localStorage.setItem(`review_cycle_${id}`, cycle);
    setShowRating(false);
  };

  const filteredLessons = lessons.filter(
    (l) => Number(l.course) === Number(id)
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div className="lessons-page">

      <h1>Lessons</h1>

      {(user?.role === "admin" || user?.role === "instructor") && (
        <LessonForm
          courseId={Number(id)}
          token={token}
          refresh={fetchData}
        />
      )}

      {filteredLessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
          onUpdate={fetchData} // ✅ FIXED HERE
        />
      ))}

      {showRating && (
        <div className="rating-overlay">
          <div className="rating-modal">

            <h2>Great Progress 🎉</h2>

            <RatingStars
              courseId={Number(id)}
              onRated={handleCloseRating}
            />

            <button className="skip-btn" onClick={handleCloseRating}>
              Skip
            </button>

          </div>
        </div>
      )}

    </div>
  );
}