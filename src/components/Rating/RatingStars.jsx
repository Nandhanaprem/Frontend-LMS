import { useState } from "react";
import API from "../../Services/api";
import "./RatingStars.css";

export default function RatingStars({ courseId, onRated }) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitRating = async () => {
    if (!rating) {
      setError("Please select rating");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await API.post("/rating/", {
        course_id: Number(courseId),
        rating,
        review,
      });

      setSubmitted(true);
      onRated?.(); // close modal
    } catch (err) {
      console.error(err.response?.data || err);
      setError("Failed to submit rating");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rating-box">

      <h3>Rate your experience</h3>

      {error && <p className="error-text">{error}</p>}

      {/* ⭐ STARS */}
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            onClick={() => !submitted && setRating(n)}
            style={{ color: n <= rating ? "gold" : "#ccc" }}
          >
            ★
          </span>
        ))}
      </div>

      {/* 📝 REVIEW */}
      <textarea
        placeholder="Write your review..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
        disabled={submitted}
      />

      {/* ONLY SUBMIT BUTTON */}
      <div className="rating-actions">

        <button
          className="submit-btn"
          onClick={submitRating}
          disabled={loading || submitted}
        >
          {loading ? "Submitting..." : submitted ? "Done" : "Submit"}
        </button>
         


      </div>

    </div>
  );
}