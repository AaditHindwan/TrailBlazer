import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  const [user, setUser] = useState(null);

  // theme stored centrally and persisted
  const [darkTheme, setDarkTheme] = useState(() => {
    const saved = localStorage.getItem("darkTheme");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const hideNav = ["/"]; // pages where navbar/sidebar are hidden

  // auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) navigate("/dashboard");
      else {
        // if logged out and on protected route, send to home
        if (location.pathname === "/dashboard") navigate("/");
      }
    });
    return () => unsubscribe();
  }, [navigate, location.pathname]);

  // persist theme and set html class for Tailwind dark:
  useEffect(() => {
    localStorage.setItem("darkTheme", JSON.stringify(darkTheme));
    if (darkTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkTheme]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setIsSidebarOpen(false);
      // onAuthStateChanged will set user = null and redirect to "/"
      navigate("/");
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkTheme
          ? "bg-gradient-to-r from-black  to-indigo-900 text-white"
          : "bg-gradient-to-r from-indigo-600  to-white text-gray-900"
      }`}
    >
      {/* navbar + sidebar shown on all non-landing routes */}
      {!hideNav.includes(location.pathname) && (
        <>
          <Navbar setIsSidebarOpen={setIsSidebarOpen} isSidebarOpen={isSidebarOpen} />
          <Sidebar
            isOpen={isSidebarOpen}
            darkTheme={darkTheme}
            setDarkTheme={setDarkTheme}
            handleSignOut={handleSignOut}
            user={user}
          />
        </>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
