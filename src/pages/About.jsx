
import React from "react";
import "./About.css";
import aboutImg from "../assets/images/about_us.png"; // your image
import logoImg from "../assets/images/logo.png";   // German logo


function About() {
  return (
    <div className="about-container">

      {/* SECTION 1 */}
      <div className="about-section">
        <div className="about-left">
          <h1>About Us</h1>
          <p>
            Welcome to German LMS, your gateway to mastering the German language with ease and confidence.
            Our platform is designed to provide a seamless and engaging learning experience for students of all levels.
             We believe consistency and smart learning tools are the key to success.
            Start your journey with us and unlock new opportunities.
          </p>
        </div>

        <div className="about-right">
          <img src={aboutImg} alt="About German LMS" />
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="welcome-section">
        <div className="welcome-left">
          <h2>Welcome to German LMS</h2>
          <p>
            German LMS is built with innovation and simplicity in mind.
            Our courses are designed to match real-life communication needs.
            We focus on speaking, listening, reading, and writing skills equally.
            The platform adapts to your pace, making learning stress-free.
            You get access to smart tools that enhance your understanding.
            Track your progress and stay motivated throughout your journey.
            Experience a smarter way of learning German with us.
          </p>
        </div>

        <div className="welcome-right">
          <img src={logoImg} alt="German LMS Logo" />
        </div>
      </div>
      {/* SECTION 4 - MISSION */}
            <div className="mission-section">
              <h2>Our Mission</h2>
              <p>
                Our mission is to make learning German accessible, engaging, and highly effective for everyone.
                We aim to empower learners worldwide by using innovative tools, practical approaches, and personalized support.
              </p>
            </div>

      {/* SECTION 3 */}
      <div className="features-section">
        <h2>Why Choose German LMS?</h2>

        <div className="cards">
          <div className="card">
            <h3>Flexible Learning</h3>
            <p>Learn anytime, anywhere at your own pace.</p>
          </div>

          <div className="card">
            <h3>Personalized Learning</h3>
            <p>Courses tailored to your level and goals.</p>
          </div>

          <div className="card">
            <h3>Smart Automation</h3>
            <p>AI-powered tools to track and guide progress.</p>
          </div>

          <div className="card">
            <h3>Expert Guidance</h3>
            <p>Learn from experienced instructors.</p>
          </div>
          <div className="card">
      <h3>Interactive Lessons</h3>
      <p>Engaging activities that make learning fun.</p>
    </div>

    <div className="card">
      <h3>Progress Tracking</h3>
      <p>Monitor your improvement with smart insights.</p>
    </div>

    <div className="card">
      <h3>Real-Life Practice</h3>
      <p>Learn German with practical real-world examples.</p>
    </div>

    <div className="card">
      <h3>24/7 Access</h3>
      <p>Access your courses anytime without limits.</p>
    </div>
          <div className="card">
        <h3>AI-Powered Assistance</h3>
        <p>Get smart suggestions and instant help while learning.</p>
      </div>

        </div>
      </div>

    </div>
  );
}

export default About;