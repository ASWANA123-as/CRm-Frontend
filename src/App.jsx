import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Register from "./Components/Register";
import Home from "./Components/Home";
import Login from "./Components/Login";
import AdminDashboard from "./Components/AdminDashboard";
import CommonDashboard from "./Components/CommonDashboard";
import api from "./Components/api"; // ✅ Import your Axios instance

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/common" element={<CommonDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

// ✅ Navbar Component
function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const nav = useNavigate();

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      // 🔹 Call your backend logout route
      await api.post(
        "auth/logout",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ Clear token after successful logout
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      nav("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Logout failed, please try again.");
    }
  };

  return (
    <nav className="bg-gray-900 text-white py-3 px-6 shadow-md flex justify-between items-center">
      <div className="flex items-center space-x-6">
        <Link to="/" className="text-lg font-semibold hover:text-blue-400 transition">
          🏠 Home
        </Link>
        <Link to="/register" className="hover:text-blue-400 transition">
          Register
        </Link>
        <Link to="/login" className="hover:text-blue-400 transition">
          Login
        </Link>
      </div>

      {isLoggedIn && (
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-md text-sm font-semibold transition"
        >
          Logout
        </button>
      )}
    </nav>
  );
}

export default App;
