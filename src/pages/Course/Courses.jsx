import "./Courses.css";
import { useNavigate } from "react-router-dom";

import img1 from "../../assets/images/A1.jpg";
import img2 from "../../assets/images/A2.jpg";
import img3 from "../../assets/images/B1.jpg";
import img4 from "../../assets/images/B2.png";

const courses = [
  { level: "A1", title: "Beginner German", image: img1 },
  { level: "A2", title: "Elementary German", image: img2 },
  { level: "B1", title: "Intermediate German", image: img3 },
  { level: "B2", title: "Upper Intermediate", image: img4 },
  { level: "C1", title: "Advanced German", image: img2 },
  { level: "C2", title: "Mastery German", image: img3 },
];

export default function Courses() {
  const navigate = useNavigate();

  return (
    <section className="courses">
      <h2 className="title">Explore Our Courses</h2>
      <p className="subtitle">Choose your level and start learning German</p>

      <div className="course-container">
        {courses.map((c, i) => (
          <div className="card" key={i}>
            <img src={c.image} alt={c.title} />
            <h3>{c.level}</h3>
            <p>{c.title}</p>

            <button onClick={() => navigate("/courses")}>
              Explore
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}