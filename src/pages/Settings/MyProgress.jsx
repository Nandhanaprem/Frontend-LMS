import { useEffect, useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./MyProgress.css";

export default function MyProgress() {
  const [progress, setProgress] = useState(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");

    // 🚫 BLOCK non-students immediately
    if (role !== "student") {
      alert("🚫 Only students can view progress.");
      setBlocked(true);
      return;
    }

    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const res = await axios.get(
          `${BACKEND_URL}/api/my-progress/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProgress(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProgress();
  }, []);

  // 🚫 STOP EVERYTHING (no UI, no blank page)
  if (blocked) return null;

  if (!progress) return null;

  return (
    <div className="progress-page">
      <div className="progress-card">
        <h2>📊 My Progress</h2>

        <div className="progress-box">
          <h3>Courses</h3>
          <p>{progress.total_courses || 0} courses enrolled</p>
        </div>

        <div className="progress-box">
          <h3>Lessons</h3>
          <p>
            {progress.completed_lessons || 0} /{" "}
            {progress.total_lessons || 0} completed
          </p>
        </div>

        <div className="progress-box">
          <h3>Overall Progress</h3>

          <div className="bar">
            <div
              className="fill"
              style={{ width: `${progress.progress_percent || 0}%` }}
            />
          </div>

          <p>{progress.progress_percent || 0}%</p>
        </div>

        <div className="progress-box">
          <h3>Course Breakdown</h3>

          {progress.course_progress &&
          Object.values(progress.course_progress).length > 0 ? (
            Object.values(progress.course_progress).map((course) => (
              <div key={course.level} className="course-item">
                <p className="course-title">
                  {course.course_title} ({course.level})
                </p>

                <p>
                  {course.completed} / {course.total} lessons
                </p>

                <p
                  className={
                    course.percent === 100
                      ? "completed"
                      : "course-percent"
                  }
                >
                  {course.percent === 100
                    ? "Completed ✅"
                    : `${course.percent}%`}
                </p>
              </div>
            ))
          ) : (
            <p>No course data available</p>
          )}
        </div>
      </div>
    </div>
  );
}