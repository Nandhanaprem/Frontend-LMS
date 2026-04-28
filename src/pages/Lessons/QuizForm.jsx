import { useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";
import "./QuizForm.css";

export default function QuizForm({ moduleId, refresh }) {
  const token = localStorage.getItem("access_token");

  const safeModuleId = Number(moduleId); // ✅ FIX

  const [form, setForm] = useState({
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_option: "A",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (!safeModuleId || isNaN(safeModuleId)) {
      alert("Module ID missing or invalid");
      return;
    }

    try {
      await axios.post(
        `${BACKEND_URL}/api/quizzes/`,
        {
          ...form,
          module: safeModuleId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Question Added!");

      setForm({
        question_text: "",
        option_a: "",
        option_b: "",
        option_c: "",
        option_d: "",
        correct_option: "A",
      });

      refresh();
    } catch (err) {
      console.error("Quiz save error:", err);
      alert("Failed to save question");
    }
  };
return (
  <div className="quiz-form">
    <h3 className="form-title">Add Quiz Question</h3>

    {/* ✅ QUESTION (BIG BOX) */}
    <textarea
      name="question_text"
      placeholder="Write your question here..."
      value={form.question_text}
      onChange={handleChange}
      className="question-box"
    />

    {/* ✅ OPTIONS (2 PER ROW) */}
    <div className="form-row">
      <input
        name="option_a"
        placeholder="Option A"
        value={form.option_a}
        onChange={handleChange}
      />
      <input
        name="option_b"
        placeholder="Option B"
        value={form.option_b}
        onChange={handleChange}
      />
    </div>

    <div className="form-row">
      <input
        name="option_c"
        placeholder="Option C"
        value={form.option_c}
        onChange={handleChange}
      />
      <input
        name="option_d"
        placeholder="Option D"
        value={form.option_d}
        onChange={handleChange}
      />
    </div>

    {/* ✅ CORRECT ANSWER */}
    <select
      name="correct_option"
      value={form.correct_option}
      onChange={handleChange}
    >
      <option value="A">Correct Answer: A</option>
      <option value="B">Correct Answer: B</option>
      <option value="C">Correct Answer: C</option>
      <option value="D">Correct Answer: D</option>
    </select>

    {/* ✅ BUTTON */}
    <button onClick={handleSubmit} className="save-btn">
      Save Question
    </button>
  </div>
);
}