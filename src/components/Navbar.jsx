import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";
import BACKEND_URL from "../config";

function Navbar({ user, setUser }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === "/";

  const [open, setOpen] = useState(false);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const dropdownRef = useRef(null);

  // CLOSE DROPDOWN
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    setUser(null);
    setOpen(false);
    navigate("/login");
  };

  // SEARCH
  const handleSearch = async (value) => {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }

    try {
      const token = localStorage.getItem("access_token");

      const res = await axios.get(
        `${BACKEND_URL}/api/search/?q=${value}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setResults(res.data);
      setShowResults(true);
    } catch (err) {
      console.log("Search error:", err);
    }
  };

  const goToItem = (item) => {
    setQuery("");
    setShowResults(false);

    if (item.type === "course") {
      navigate(`/courses/${item.id}`);
    }

    if (item.type === "lesson") {
      navigate(`/courses/${item.course_id}/lessons/${item.id}`);
    }
  };

  return (
    <nav className={`navbar ${isLanding ? "landing" : "internal"}`}>
      <div className="navbar-container">

        {/* LOGO */}
        <div className="logo-search">
          <div className="logo" onClick={() => navigate("/")}>
            German LMS
          </div>

          {/* SEARCH */}
          <div className="search-bar" style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Search courses or lessons..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => query && setShowResults(true)}
            />

            {showResults && results.length > 0 && (
              <div className="search-results">
                {results.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="search-item"
                    onClick={() => goToItem(item)}
                  >
                    {item.type === "course" ? "📘 Course" : "📄 Lesson"}{" "}
                    {item.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* LINKS */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/courses">Courses</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>

          {user && (user.role === "admin" || user.role === "instructor") && (
            <li><Link to="/dashboard">Dashboard</Link></li>
          )}

          {/* PROFILE */}
          <li className="profile-menu" ref={dropdownRef}>
            <div
              className="profile-trigger"
              onClick={() => {
                if (!user) navigate("/login");
                else setOpen(!open);
              }}
            >
              👤 {user?.name || "Login"}
            </div>

            {user && open && (
              <div className="nav-dropdown">
                <p onClick={() => { navigate("/profile"); setOpen(false); }}>Profile</p>
                <p onClick={() => { navigate("/settings"); setOpen(false); }}>Settings</p>
                <p onClick={handleLogout}>Logout</p>
              </div>
            )}
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;