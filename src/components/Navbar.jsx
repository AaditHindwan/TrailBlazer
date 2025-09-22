import React from "react";
import { Link } from "react-router-dom";
import { FaSun, FaMoon } from "react-icons/fa";

const Navbar = ({ darkTheme, setDarkTheme, handleSignOut, user }) => {
  const toggleTheme = () => setDarkTheme((s) => !s);

  return (
    <nav
      className="bg-gray-800 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8"
      style={{ height: "5.5rem" }} // thicker navbar
    >
      {/* Left: Logo */}
      <Link to="/dashboard" className="text-white text-4xl font-extrabold">
        TrailBlazer
      </Link>

      {/* Center: Links */}
      <ul className="flex space-x-10 text-lg font-semibold ml-16 text-gray-300">
        <li>
          <Link
            to="/dashboard"
            className="hover:text-gray-300 transition-colors"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/tasks"
            className="hover:text-gray-300 transition-colors"
          >
            Tasks
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className="hover:text-gray-300 transition-colors"
          >
            About
          </Link>
        </li>
      </ul>

      {/* Right: Theme toggle + Sign Out */}
      <div className="flex items-center space-x-6">
        {/* Theme toggle */}
        <div
          className="relative w-16 h-8 flex items-center rounded-full cursor-pointer transition duration-300 bg-gray-300"
          onClick={toggleTheme}
        >
          <span
            className={`absolute w-7 h-7 bg-white rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center ${
              darkTheme ? "translate-x-1" : "translate-x-8"
            }`}
          >
            {darkTheme ? (
              <FaMoon className="text-blue-500" />
            ) : (
              <FaSun className="text-yellow-400" />
            )}
          </span>
        </div>

        {/* Sign Out */}
        {user && (
          <button
            onClick={handleSignOut}
            className="bg-red-500 py-2 px-4 rounded-full text-white font-semibold hover:bg-red-600 transition"
          >
            Sign Out
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
