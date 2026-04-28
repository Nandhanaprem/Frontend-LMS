import { useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";

export default function VoicePracticeForm({ moduleId, token, refresh }) {
  const [text, setText] = useState("");
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("module", moduleId);
      formData.append("word_or_sentence", text);

      if (audio) {
        formData.append("audio_file", audio); // ✅ FIXED
      }

      await axios.post(
        `${BACKEND_URL}/api/voice/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setText("");
      setAudio(null);

      setTimeout(() => {
        refresh();
      }, 300);

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to add voice practice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleAdd} style={{ marginTop: "10px" }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter word or sentence"
        required
        style={{
          padding: "6px",
          marginBottom: "6px",
          width: "100%",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />

      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setAudio(e.target.files[0])}
        style={{ marginBottom: "6px" }}
      />

      <button disabled={loading}>
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}