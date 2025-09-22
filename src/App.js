import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import Tasks from "./components/Tasks";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [darkTheme, setDarkTheme] = useState(() => {
    const saved = localStorage.getItem("darkTheme");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const navigate = useNavigate();
  const location = useLocation();
  const hideNav = ["/"];

  // ✅ Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // ✅ Theme handling
  useEffect(() => {
    localStorage.setItem("darkTheme", JSON.stringify(darkTheme));
    if (darkTheme) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkTheme]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkTheme
          ? "bg-gradient-to-r from-gray-900 to-indigo-900 text-white"
          : "bg-gradient-to-r from-indigo-600 to-white text-gray-900"
      } ${!hideNav.includes(location.pathname) ? "pt-24" : ""}`} // ✅ Only add padding when navbar is shown
    >
      {!hideNav.includes(location.pathname) && (
        <Navbar
          darkTheme={darkTheme}
          setDarkTheme={setDarkTheme}
          handleSignOut={handleSignOut}
          user={user}
        />
      )}

      <Routes>
        {/* Root redirects logged-in users to dashboard */}
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" replace /> : <Home />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/tasks"
          element={user ? <Tasks user={user} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/about"
          element={user ? <div>About Page</div> : <Navigate to="/" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
