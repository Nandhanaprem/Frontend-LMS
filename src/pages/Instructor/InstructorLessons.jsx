import { useParams } from "react-router-dom";
import { useState } from "react";

export default function InstructorLessons() {
  const { id } = useParams();

  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState("");

  const addLesson = () => {
    if (!title) return;

    const newLesson = {
      id: Date.now(),
      title,
    };

    setLessons([...lessons, newLesson]);
    setTitle("");
  };

  return (
    <div>
      <h2>Lessons for Course {id}</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter lesson title"
      />

      <button onClick={addLesson}>Add Lesson</button>

      <hr />

      {lessons.length === 0 && <p>No lessons yet</p>}

      {lessons.map((lesson) => (
        <p key={lesson.id}>{lesson.title}</p>
      ))}
    </div>
  );
}