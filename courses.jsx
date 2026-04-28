import { useState, useEffect } from "react";
import "./Carousel.css";
import Navbar from "../components/Navbar";

import img1 from "../assets/images/lerning1.jpg";
import img2 from "../assets/images/lerning.jpg";
import img3 from "../assets/images/lerning3.jpg";

export default function Carousel() {
  const images = [img1, img2, img3];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">

      {/* 🔥 Navbar inside carousel */}
      <Navbar />

      {images.map((img, i) => (
        <div
          className={`slide ${i === index ? "active" : ""}`}
          key={i}
        >
          <img src={img} alt="slide" />

          <div className="overlay">
            <h1>Learn German Faster</h1>
            <p>Start your journey with interactive lessons</p>
            <button>Start Learning</button>
          </div>
        </div>
      ))}
    </div>
  );
}