import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BACKEND_URL from "../../config";
import "./ModuleCard.css";
import VoicePracticeForm from "../../components/Voice/VoicePracticeForm";
import VoicePracticePlayer from "../../components/Voice/VoicePracticePlayer";

export default function ModuleCard({ mod, token, user, refresh }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(mod.title);
  const [file, setFile] = useState(null);
  const [subtitle, setSubtitle] = useState(null);

  const navigate = useNavigate();

  const isAdmin =
    user?.role === "admin" || user?.role === "instructor";

  const fileUrl = mod.file_url;

  const handleDelete = async (e) => {
    e.stopPropagation();
    try {
      await axios.delete(`${BACKEND_URL}/api/modules/${mod.id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      refresh?.(); // ✅ safe call
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("title", title);

      if (file) formData.append("file", file);
      if (subtitle) formData.append("subtitle_file", subtitle);

      await axios.patch(
        `${BACKEND_URL}/api/modules/${mod.id}/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setEditing(false);
      refresh?.();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="module-card">

      {editing ? (
        <div className="module-edit">
          <input value={title} onChange={(e) => setTitle(e.target.value)} />

          <p>Replace File</p>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0])} />

          {mod.module_type === "video" && (
            <>
              <p>Replace Subtitle (.vtt)</p>
              <input
                type="file"
                accept=".vtt"
                onChange={(e) => setSubtitle(e.target.files?.[0])}
              />
            </>
          )}

          <button onClick={handleUpdate}>Save</button>
        </div>
      ) : (
        <h4>{mod.title}</h4>
      )}

      {mod.module_type === "video" && fileUrl && (
        <video controls width="100%">
          <source src={fileUrl} type="video/mp4" />
        </video>
      )}

      {mod.module_type === "pdf" && fileUrl && (
        <a href={fileUrl} target="_blank" rel="noreferrer">
          📄 Open PDF
        </a>
      )}

      {/* VOICE */}
      {mod.module_type === "voice" && (
        <>
          {mod.voice_practice?.length === 0 && (
            <p style={{ color: "gray" }}>
              No practice added yet. Add words/sentences below 👇
            </p>
          )}

          {mod.voice_practice?.length > 0 && (
            <VoicePracticePlayer module={mod} token={token} />
          )}

          {isAdmin && (
            <VoicePracticeForm
              moduleId={mod.id}
              token={token}
              refresh={refresh}
            />
          )}
        </>
      )}

      {mod.module_type === "grammar" && (
        <p>{mod.content_text}</p>
      )}

      {mod.module_type === "quiz" && (
        <button onClick={() => navigate(`/quiz/${mod.id}`)}>
          Open Quiz
        </button>
      )}

      {isAdmin && (
        <div>
          <button onClick={() => setEditing(!editing)}>
            {editing ? "Cancel" : "Edit"}
          </button>

          <button onClick={handleDelete}>Delete</button>
        </div>
      )}
    </div>
  );
}