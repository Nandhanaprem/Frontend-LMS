import { useState } from "react";
import "./ModuleForm.css";

export default function ModuleForm({ lessonId, onAdd }) {
  const [form, setForm] = useState({
    module_type: "video",
    title: "",
    file: null,
    subtitle_file: null,
    content_text: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("lesson", lessonId);
      formData.append("module_type", form.module_type);
      formData.append("title", form.title);

      if (form.file) formData.append("file", form.file);
      if (form.subtitle_file)
        formData.append("subtitle_file", form.subtitle_file);
      if (form.content_text)
        formData.append("content_text", form.content_text);

      await onAdd(formData);

      setForm({
        module_type: "video",
        title: "",
        file: null,
        subtitle_file: null,
        content_text: "",
      });

    } catch (err) {
      console.error(err);
      alert("Failed to add module");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="module-form" onSubmit={handleSubmit}>
      <h4>Add Module</h4>

      <select
        name="module_type"
        value={form.module_type}
        onChange={handleChange}
      >
        <option value="video">Video</option>
        <option value="pdf">PDF</option>
        <option value="grammar">Grammar</option>
        <option value="voice">Voice</option>
        <option value="quiz">Quiz</option>
      </select>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />

      {/* FILE ONLY FOR VIDEO/PDF */}
      {(form.module_type === "video" ||
        form.module_type === "pdf") && (
        <input type="file" name="file" onChange={handleChange} />
      )}

      {/* SUBTITLE */}
      {form.module_type === "video" && (
        <input
          type="file"
          name="subtitle_file"
          accept=".vtt"
          onChange={handleChange}
        />
      )}

      {/* GRAMMAR */}
      {form.module_type === "grammar" && (
        <textarea
          name="content_text"
          value={form.content_text}
          onChange={handleChange}
          placeholder="Grammar text"
        />
      )}

      <button disabled={loading}>
        {loading ? "Adding..." : "Add Module"}
      </button>
    </form>
  );
}