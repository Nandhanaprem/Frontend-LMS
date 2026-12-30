import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BACKEND_URL from "../../config";
import "./CoursesPage.css";

export default function CoursesPage() {

  const [courses, setCourses] = useState([]);

  const navigate = useNavigate();

  // FIXED TOKEN
  const token = localStorage.getItem("access_token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const fetchCourses = async () => {

    if (!token) {
      return console.error("No token found");
    }

    try {

      const res = await axios.get(
        `${BACKEND_URL}/api/courses/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCourses(res.data.results || res.data);

    } catch (err) {

      console.error("FETCH ERROR:", err);

    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this course?")) {
      return;
    }

    try {

      await axios.delete(
        `${BACKEND_URL}/api/courses/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchCourses();

    } catch (err) {

      console.error("DELETE ERROR:", err);

    }
  };

  return (

    <div className="courses-page">

      <h1>Select the Level</h1>

      {/* ADMIN ADD COURSE */}
      {user?.role === "admin" && (

        <button
          className="add-course-btn"
          onClick={() => navigate("/add-course")}
        >
          + Add Course
        </button>

      )}

      <div className="levels">

        {courses.length === 0 ? (

          <p>No courses available</p>

        ) : (

          courses.map((course) => (

            <div
              key={course.id}
              className="level-card"
            >

              {/* LEVEL */}
              {course.level && (
                <span className="level-badge">
                  {course.level}
                </span>
              )}

              {/* PREMIUM BADGE */}
              {course.is_paid && (

                <span className="paid-badge">

                  {course.has_access
                    ? "Purchased ✅"
                    : `🔒 Premium • ₹${course.price || 0}`}

                </span>

              )}

              {/* TITLE */}
              <h2 className="course-title">
                {course.title}
              </h2>

              {/* DESCRIPTION */}
              {course.description && (

                <p className="course-desc">
                  {course.description}
                </p>

              )}

            {/* ACCESS BUTTON */}
{(!course.is_paid || course.has_access) ? (

  <button
    className="view-lessons-btn"
    onClick={() =>
      navigate(`/courses/${course.id}`)
    }
  >
    View Lessons
  </button>

) : (

  <button
    className="buy-btn"
    onClick={() =>
      navigate(`/buy-course/${course.id}`)
    }
  >
    🔒 Buy Now ₹{course.price}
  </button>

)}

              {/* ADMIN ACTIONS */}
              {user?.role === "admin" && (

                <div className="admin-actions">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      navigate(
                        `/admin/editcourse/${course.id}`,
                        {
                          state: { course },
                        }
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(course.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              )}

            </div>

          ))

        )}

      </div>

    </div>
  );
}