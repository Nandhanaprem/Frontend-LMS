export default function CourseForm({ form, setForm, onSubmit, title }) {
  return (
    <div className="form-wrapper">
      <form className="course-form" onSubmit={onSubmit}>
        <h2>{title}</h2>

        <input
          type="text"
          placeholder="Course Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        {/* ✅ NEW CATEGORY (OPTIONAL) */}
        <input
          type="text"
          placeholder="Category (Speaking, Business...)"
          value={form.category || ""}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        {/* ✅ OPTIONAL LEVEL */}
        <input
          type="text"
          placeholder="Level (A1–C2)"
          value={form.level || ""}
          onChange={(e) =>
            setForm({ ...form, level: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          value={form.description || ""}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">{title}</button>
      </form>
    </div>
  );
}