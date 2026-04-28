import { useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./QuizPlayer.css";

export default function QuizPlayer({ quizzes = [], moduleId, user }) {
  const isAdmin =
    user?.role === "admin" || user?.role === "instructor";

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // ADMIN EDIT STATE
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_option: "A",
  });

  const token = localStorage.getItem("access_token");

  // ================= EMPTY =================
  if (!quizzes.length) {
    return <p style={{ textAlign: "center" }}>No questions available</p>;
  }

  // ================= ADMIN VIEW =================
  if (isAdmin) {
    const handleDelete = async (id) => {
      if (!window.confirm("Delete this question?")) return;

      try {
        await axios.delete(`${BACKEND_URL}/api/quizzes/${id}/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Deleted");
        window.dispatchEvent(new Event("dataUpdated"));
      } catch (err) {
        alert("Delete failed");
      }
    };

    const handleEdit = (q) => {
      setEditingId(q.id);
      setEditForm({ ...q });
    };

    const handleUpdate = async () => {
      try {
        await axios.patch(
          `${BACKEND_URL}/api/quizzes/${editingId}/`,
          { ...editForm, module: moduleId },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        alert("Updated");
        window.dispatchEvent(new Event("dataUpdated"));
      } catch {
        alert("Update failed");
      }
    };

    return (
      <div className="quiz-container">
        <h2>Quiz Preview (Admin)</h2>

        {quizzes.map((q, i) => (
          <div key={q.id} className="quiz-admin-item">
            {editingId === q.id ? (
              <>
                <textarea
                  value={editForm.question_text}
                  onChange={(e) =>
                    setEditForm({ ...editForm, question_text: e.target.value })
                  }
                />

                <input
                  value={editForm.option_a}
                  onChange={(e) =>
                    setEditForm({ ...editForm, option_a: e.target.value })
                  }
                />
                <input
                  value={editForm.option_b}
                  onChange={(e) =>
                    setEditForm({ ...editForm, option_b: e.target.value })
                  }
                />
                <input
                  value={editForm.option_c}
                  onChange={(e) =>
                    setEditForm({ ...editForm, option_c: e.target.value })
                  }
                />
                <input
                  value={editForm.option_d}
                  onChange={(e) =>
                    setEditForm({ ...editForm, option_d: e.target.value })
                  }
                />

                <select
                  value={editForm.correct_option}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      correct_option: e.target.value,
                    })
                  }
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>

                      <div className="admin-actions">
        <button className="save-btn" onClick={handleUpdate}>
          Save
        </button>
        <button className="cancel-btn" onClick={() => setEditingId(null)}>
          Cancel
        </button>
      </div>
              </>
            ) : (
              <>
                <p><b>{i + 1}. {q.question_text}</b></p>

                <div className="admin-options">
                  {q.option_a && <p>A: {q.option_a}</p>}
                  {q.option_b && <p>B: {q.option_b}</p>}
                  {q.option_c && <p>C: {q.option_c}</p>}
                  {q.option_d && <p>D: {q.option_d}</p>}
                </div>

                <p><b>Correct:</b> {q.correct_option}</p>

                <div className="admin-actions">
          <button className="edit-btn" onClick={() => handleEdit(q)}>
            Edit
          </button>
          <button className="delete-btn" onClick={() => handleDelete(q.id)}>
            Delete
          </button>
        </div>
              </>
            )}
          </div>
        ))}
      </div>
    );
  }

  // ================= STUDENT VIEW =================
  const q = quizzes[index];

  // ✅ REMOVE EMPTY OPTIONS
  const options = [
    { key: "A", value: q.option_a },
    { key: "B", value: q.option_b },
    { key: "C", value: q.option_c },
    { key: "D", value: q.option_d },
  ].filter((opt) => opt.value && opt.value.trim() !== "");

  // ✅ SELECT ANSWER
  const handleSelect = (key) => {
    if (selected) return;

    setSelected(key);

    const updated = [...answers];
    updated[index] = key;
    setAnswers(updated);
  };

  // ✅ NEXT QUESTION
  const next = () => {
    if (selected === null) return;

    if (index < quizzes.length - 1) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  // ✅ RESULT
  if (showResult) {
    const score = answers.filter(
      (a, i) => a === quizzes[i]?.correct_option
    ).length;

    return (
      <div className="quiz-container">
        <h2>Completed 🎉</h2>
        <h3>{score} / {quizzes.length}</h3>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h3>Question {index + 1} / {quizzes.length}</h3>

      <p className="quiz-question-text">{q.question_text}</p>

      <div className="quiz-options">
        {options.map((opt) => {
          const isCorrect = opt.key === q.correct_option;
          const isSelected = selected === opt.key;

          return (
            <button
              key={opt.key}
              onClick={() => handleSelect(opt.key)}
              disabled={selected !== null}
              className={`option-card 
                ${selected && isCorrect ? "correct" : ""} 
                ${selected && isSelected && !isCorrect ? "wrong" : ""}
              `}
            >
              <span className="option-key">{opt.key}</span>
              <span className="option-text">{opt.value}</span>
            </button>
          );
        })}
      </div>

      <button
        onClick={next}
        disabled={selected === null}
        className="next-btn"
      >
        {index === quizzes.length - 1 ? "Finish" : "Next"}
      </button>
    </div>
  );
}