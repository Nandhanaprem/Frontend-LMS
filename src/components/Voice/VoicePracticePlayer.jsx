import { useState } from "react";
import BACKEND_URL from "../../config";
import "./VoicePracticePlayer.css";

export default function VoicePracticePlayer({ module, token, refresh }) {
  const practices = module.voice_practice || [];

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [retry, setRetry] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // ADMIN STATES
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const isAdmin =
    user?.role === "admin" || user?.role === "instructor";

  if (!practices.length) {
    return <p className="vp-empty">No voice practice available</p>;
  }

  const practice = practices[index];
  const sentence = practice.word_or_sentence;

  
  const speak = () => {
    if (practice.audio_url) {
      new Audio(practice.audio_url).play();
    } else {
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = "de-DE";
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${BACKEND_URL}/api/voice/${id}/`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      refresh?.(); 
    } catch (err) {
      console.error(err);
    }
  };

  
  const startEdit = (p) => {
    setEditId(p.id);
    setEditText(p.word_or_sentence);
  };

  //  SAVE EDIT
  const saveEdit = async () => {
    try {
      await fetch(`${BACKEND_URL}/api/voice/${editId}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          word_or_sentence: editText,
        }),
      });

      setEditId(null);
      setEditText("");
      refresh?.(); // ✅ refresh list
    } catch (err) {
      console.error(err);
    }
  };

  //  RECORD 
  const startRecording = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech recognition not supported");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "de-DE";

  let hasResult = false; // track if we got speech

  setLoading(true);
  recognition.start();

  // ⏱️ Timeout fallback (e.g., 5 seconds)
  const timeout = setTimeout(() => {
    if (!hasResult) {
      recognition.stop();
      setLoading(false);
      alert("No voice detected. Please try again.");
    }
  }, 5000);

  recognition.onresult = async (event) => {
    hasResult = true;
    clearTimeout(timeout);

    const spoken = event.results[0][0].transcript;

    try {
      const res = await fetch(`${BACKEND_URL}/api/voice-attempts/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          voice_practice: practice.id,
          expected_text: sentence,
          spoken_text: spoken,
        }),
      });

      const data = await res.json();
      setResult(data);

      const updated = [...answers];
      updated[index] = data.is_correct;
      setAnswers(updated);

      if (data.is_correct) {
        setTimeout(() => next(), 1500);
      } else {
        if (!retry) setRetry(true);
        else setTimeout(() => next(), 1500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ❗ Handle errors (important!)
  recognition.onerror = (event) => {
    clearTimeout(timeout);
    console.error("Speech recognition error:", event.error);
    setLoading(false);
    alert("Error capturing voice. Please try again.");
  };

  // ❗ Handle end (when user says nothing)
  recognition.onend = () => {
    clearTimeout(timeout);
    if (!hasResult) {
      setLoading(false);
      alert("No speech detected.");
    }
  };
};

  const next = () => {
    setRetry(false);
    setResult(null);

    if (index < practices.length - 1) {
      setIndex(index + 1);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    const correct = answers.filter((a) => a).length;
    const avg =
      answers.length > 0
        ? Math.round((correct / answers.length) * 100)
        : 0;

    return (
      <div className="vp-container">
        <h2>🎉 Voice Practice Completed</h2>
        <h3>Accuracy Avg: {avg}%</h3>
      </div>
    );
  }

  return (
    <div className="vp-container">

      <h2 className="vp-title">🎤 Voice Practice</h2>

      <p className="vp-progress">
        {index + 1} / {practices.length}
      </p>

      <p className="vp-sentence">{sentence}</p>

      <div className="vp-buttons">
        <button onClick={speak}>🔊 Listen</button>

        <button onClick={startRecording} disabled={loading}>
          {loading ? "Listening..." : "🎤 Speak"}
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div className="vp-result">
          <p>Accuracy: {result.accuracy}%</p>
        </div>
      )}

      {/* ✅ ADMIN PANEL (CLEAN SMALL BOX UNDER INPUT) */}
      {isAdmin && (
        <div className="admin-voice-panel">

          <h4>📚 Added Words</h4>

          {practices.map((p) => (
            <div key={p.id} className="voice-item">

              {editId === p.id ? (
                <div>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <button onClick={saveEdit}>Save</button>
                  <button onClick={() => setEditId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <span>{p.word_or_sentence}</span>

                  <div className="voice-actions">
                    <button onClick={() => startEdit(p)}>Edit</button>

                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{ color: "red" }}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>
      )}

    </div>
  );
}