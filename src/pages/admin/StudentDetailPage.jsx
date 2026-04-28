import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./StudentDetailPage.css"; 

export default function StudentDetail() {
  const { id } = useParams();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      const token = localStorage.getItem("access_token");

      const res = await axios.get(
        `${BACKEND_URL}/api/students/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStudent(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!student) return <p>No student found</p>;

  const progress = student.progress || {};
  const courses = progress.course_progress || {};

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Details</h2>

      <div>
        <p><b>Name:</b> {student.first_name}</p>
        <p><b>Email:</b> {student.email}</p>
        <p><b>Role:</b> {student.role}</p>
      </div>

      <hr />

      {/* OVERALL PROGRESS */}
      <h3>Overall Progress</h3>

      <p>
        Lessons: {progress.completed_lessons} / {progress.total_lessons}
      </p>

      <p>Quiz Attempts: {progress.quiz_attempts}</p>

      <p><b>{progress.progress_percent}% Completed</b></p>

      <hr />

      {/* COURSE WISE PROGRESS */}
      <h3>Course Wise Progress</h3>

      <div>
        {Object.values(courses)
          .filter((c) => c.total > 0)   // hide empty courses
          .map((course, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <h4>{course.level} - {course.course_title}</h4>

              <p>
                {course.completed} / {course.total} Lessons Completed
              </p>

              <div
                style={{
                  height: "10px",
                  background: "#eee",
                  borderRadius: "5px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${
                      course.total > 0
                        ? (course.completed / course.total) * 100
                        : 0
                    }%`,
                    background: "green",
                  }}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}