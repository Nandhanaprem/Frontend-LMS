import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import QuizPlayer from "../../components/Quiz/QuizPlayer";
import QuizForm from "./QuizForm";
import BACKEND_URL from "../../config";
import "./QuizPage.css"; // ✅ ADD THIS

export default function QuizPage({ user }) {
  const { moduleId } = useParams();
  const token = localStorage.getItem("access_token");

  const [quizzes, setQuizzes] = useState([]);

  const isAdmin =
    user?.role === "admin" || user?.role === "instructor";

  const fetchQuizzes = () => {
    axios
      .get(`${BACKEND_URL}/api/quizzes/?module=${moduleId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setQuizzes(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchQuizzes();
  const handler = () => {
      fetchQuizzes();
    };

    window.addEventListener("dataUpdated", handler);

    return () => {
      window.removeEventListener("dataUpdated", handler);
    };
  }, [moduleId]);
 
  return (
    <div className="quiz-page">
      <h2 className="quiz-title">Quiz Module</h2>

      {isAdmin && (
        <div className="quiz-card">
          <QuizForm moduleId={moduleId} refresh={fetchQuizzes} />
        </div>
      )}

      <div className="quiz-player-wrapper">
        <div className="quiz-card">
          <QuizPlayer
            quizzes={quizzes}
            moduleId={moduleId}
            user={user}
          />
        </div>
      </div>
    </div>
  );
}