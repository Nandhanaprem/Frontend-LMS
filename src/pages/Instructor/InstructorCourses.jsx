import { useState } from "react";
import { Link } from "react-router-dom";

export default function InstructorCourses() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");

  const addCourse = () => {
    if (!title) return;

    const newCourse = {
      id: Date.now(),
      title,
    };

    setCourses([...courses, newCourse]);
    setTitle("");
  };

  return (
    <div>
      <h2>My Courses</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter course title"
      />

      <button onClick={addCourse}>Add Course</button>

      <hr />

      {courses.length === 0 && <p>No courses yet</p>}

      {courses.map((course) => (
        <div key={course.id}>
          <h3>{course.title}</h3>

          <Link to={`/instructor/courses/${course.id}/lessons`}>
            <button>Manage Lessons</button>
          </Link>
        </div>
      ))}
    </div>
  );
}