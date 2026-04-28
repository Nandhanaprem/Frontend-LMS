import "../Dashboard/dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import BACKEND_URL from "../../config";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("students");

  const token = localStorage.getItem("access_token");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (user?.role !== "admin" && tab === "instructors") {
      setTab("students");
    }
  }, [tab, user]);

  const fetchData = async () => {
    try {
      const [sRes, iRes] = await Promise.all([
        axios.get(`${BACKEND_URL}/api/students/`, { headers }),

        user?.role === "admin"
          ? axios.get(`${BACKEND_URL}/api/instructors/`, { headers })
          : Promise.resolve({ data: [] }),
      ]);

      setStudents(sRes.data);
      setInstructors(iRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteInstructor = async (id) => {
    try {
      await axios.delete(`${BACKEND_URL}/api/users/${id}/delete/`, {
        headers,
      });

      setInstructors((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const filterUsers = (list) =>
    list.filter(
      (u) =>
        (u.first_name || "").toLowerCase().includes(search.toLowerCase()) ||
        (u.email || "").toLowerCase().includes(search.toLowerCase())
    );

  const filteredStudents = filterUsers(students);
  const filteredInstructors = filterUsers(instructors);

  return (
    <div className="dashboard-container admin">
      <h1 className="dashboard-title">Dashboard</h1>

      {/* BUTTONS */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setTab("students")} className="dashboard-btn">
          🎓 Students
        </button>

        {user?.role === "admin" && (
          <>
            <button
              onClick={() => setTab("instructors")}
              className="dashboard-btn"
            >
              👨‍🏫 Instructors
            </button>

            <button
              className="dashboard-btn"
              style={{ background: "green" }}
              onClick={() => navigate("/add-instructor")}
            >
              ➕ Add Instructor
            </button>
          </>
        )}
      </div>

      {/* SEARCH (SMALL) */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "6px 10px",
          width: "220px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {/* STUDENTS */}
      {tab === "students" && (
        <>
          <h2>🎓 Students</h2>

          <div className="dashboard-grid">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((s) => (
                <div
                  key={s.id}
                  className="dashboard-card"
                  onClick={() => navigate(`/student/${s.id}`)}
                >
                  <h3>{s.first_name || "No Name"}</h3>
                  <p>{s.email}</p>
                </div>
              ))
            ) : (
              <p>No students found</p>
            )}
          </div>
        </>
      )}

      {/* INSTRUCTORS */}
      {tab === "instructors" && user?.role === "admin" && (
        <>
          <h2>👨‍🏫 Instructors</h2>

          <div className="dashboard-grid">
            {filteredInstructors.length > 0 ? (
              filteredInstructors.map((i) => (
                <div key={i.id} className="dashboard-card">
                  <h3>{i.first_name || "No Name"}</h3>
                  <p>{i.email}</p>

                  <button
                    onClick={() => deleteInstructor(i.id)}
                    style={{
                      marginTop: "8px",
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 8px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <p>No instructors found</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}