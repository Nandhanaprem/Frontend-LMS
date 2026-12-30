import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CoursesPage from "./pages/Course/CoursesPage";
import LessonsPage from "./pages/Lessons/LessonsPage";
import LessonDetailPage from "./pages/Lessons/LessonDetailPage";
import Login from "./pages/Login/Login";
import Register from "./pages/Register";
import AddInstructor from "./pages/admin/AddInstructor";
import AddCourse from "./pages/admin/AddCourse";
import EditCourse from "./pages/admin/EditCourse";
import QuizPage from "./pages/Lessons/QuizPage";
import QuizResultsPage from "./pages/admin/QuizResultsPage";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import StudentDetailPage from "./pages/admin/StudentDetailPage";


// PROFILE
import Profile from "./pages/Profile/Profile";
import EditProfile from "./pages/EditProfile/EditProfile";
import Settings from "./pages/Settings/Settings";
import ChangePassword from "./pages/Settings/ForgotPassword";
import BuyCourse from "./pages/Course/BuyCourse";
// Progress
import MyProgress from "./pages/Settings/MyProgress";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// ================= LAYOUT =================
function Layout({ user, setUser, theme, setTheme }) {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideLayout && <Navbar user={user} setUser={setUser} />}

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* AUTH */}
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />

        {/* SETTINGS */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <Settings theme={theme} setTheme={setTheme} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/forgot-password"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <ChangePassword />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-progress"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <MyProgress />
            </ProtectedRoute>
          }
        />

        {/* COURSES */}
        <Route
          path="/courses"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <CoursesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/:id"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <LessonsPage user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/:courseId/lessons/:lessonId"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <LessonDetailPage user={user} />
            </ProtectedRoute>
          }
        />
        <Route
            path="/buy-course/:id"
            element={
              <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
                <BuyCourse user={user} />
              </ProtectedRoute>
            }
            />

       


        {/* PROFILE */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <Profile user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <EditProfile user={user} setUser={setUser} />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/add-course"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor"]}>
              <AddCourse />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-instructor"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AddInstructor />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/editcourse/:id"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor"]}>
              <EditCourse />
            </ProtectedRoute>
          }
        />

        {/* QUIZ */}
        <Route
          path="/quiz/:moduleId"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor", "student"]}>
              <QuizPage user={user} />
            </ProtectedRoute>
          }
        />


        <Route
          path="/quiz-results"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor"]}>
              <QuizResultsPage user={user} />
            </ProtectedRoute>
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/:id"
          element={
            <ProtectedRoute allowedRoles={["admin", "instructor"]}>
              <StudentDetailPage />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

// ================= APP =================
function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Router>
      <Layout
        user={user}
        setUser={setUser}
        theme={theme}
        setTheme={setTheme}
      />
    </Router>
  );
}

export default App;