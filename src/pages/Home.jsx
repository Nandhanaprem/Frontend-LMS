// src/pages/Home.jsx

import React from "react";
import Carousel from "../components/Carousel";
import Features from "../pages/Features";
import Courses from "./Course/Courses";
import Testimonial from "../pages/Testimonial";

function Home() {
  return (
    <div>

      {/* 🔥 HERO CAROUSEL */}
      <Carousel />

      {/* 🔥 FEATURES SECTION */}
      <Features />

      {/* 🔥 COURSE CARDS (ADDED HERE) */}
      <Courses />

      {/* 🔥 TESTIMONIAL */}
      <Testimonial />

    </div>
  );
}

export default Home;