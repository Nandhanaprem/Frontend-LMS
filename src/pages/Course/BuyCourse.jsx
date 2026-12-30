import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./BuyCourse.css";

export default function BuyCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(
          `${BACKEND_URL}/api/courses/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setCourse(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCourse();
  }, [id]);

  const handleFakePayment = async () => {
    try {
      await axios.post(
        `${BACKEND_URL}/api/purchase-course/`,
        { course_id: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Payment successful ✅ Course unlocked!");
      navigate(`/courses/${id}`);
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div className="buy-course-wrapper">

      <div className="buy-course-card">

        <h1>Buy Course</h1>

        <h2>{course.title}</h2>

        <p className="price-text">
          Price: ₹{course.price}
        </p>

        <button
          className="pay-btn"
          onClick={handleFakePayment}
        >
          Pay Now ₹{course.price}
        </button>

      </div>

    </div>
  );
}