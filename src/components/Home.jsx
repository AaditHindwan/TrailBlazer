import React, { useEffect, useState } from "react";
import { signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Watch for login state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        navigate("/tasks"); // 🚀 redirect after login
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      // user will be caught by onAuthStateChanged
    } catch (error) {
      console.error("Login failed:", error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-black via-gray-800 to-indigo-900 text-white text-center px-4">
      <h1 className="text-4xl font-bold mb-6">Welcome to ＴａｓｋＭａｓｔｅｒ</h1>
      <p className="text-lg mb-8">Your personal Task Manager, simplified.</p>

      {!user ? (
        <button
          onClick={handleGoogleLogin}
          className="flex items-center gap-3 bg-white text-gray-700 px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          <FaGoogle className="text-gray-700 text-xl" />
          <span className="font-semibold">Sign in with Google</span>
        </button>
      ) : (
        <p className="mt-6 text-lg">Redirecting to your tasks...</p>
      )}
    </div>
  );
};

export default Home;
