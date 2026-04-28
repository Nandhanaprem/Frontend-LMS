// Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Branding */}
        <div className="footer-section">
          <h2 className="footer-logo">German LMS</h2>
          <p className="footer-text">
            Empowering learners worldwide with top-quality online courses.
          </p>
          <p className="footer-copy">&copy; {new Date().getFullYear()} LMS Academy. All rights reserved.</p>
        </div>

        {/* Courses */}
        <div className="footer-section">
          <h3 className="footer-title">Courses</h3>
          <ul className="footer-links">
            <li><a href="/courses/popular">Popular Courses</a></li>
            <li><a href="/courses/new">New Courses</a></li>
            <li><a href="/categories">Course Categories</a></li>
            <li><a href="/resources">Free Resources</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3 className="footer-title">Support</h3>
          <ul className="footer-links">
            <li><a href="/help">Help Center / FAQ</a></li>
            <li><a href="mailto:support@lmsacademy.com">Contact Support</a></li>
            <li><a href="/technical">Technical Support</a></li>
          </ul>
        </div>

        {/* Community / Social */}
        <div className="footer-section">
          <h3 className="footer-title">Community</h3>
          <ul className="footer-links">
            <li><a href="/forum">Student Forum</a></li>
            <li><a href="/blog">Blog & Tips</a></li>
            <li><a href="/newsletter">Subscribe Newsletter</a></li>
          </ul>

          <div className="footer-social">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
        </div>

      </div>

      {/* Bottom Legal */}
      <div className="footer-bottom">
        <a href="/terms">Terms of Service</a> | <a href="/privacy">Privacy Policy</a>
      </div>
    </footer>
  );
};

export default Footer;