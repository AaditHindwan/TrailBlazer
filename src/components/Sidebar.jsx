import React from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import { Link } from "react-router-dom";

const Sidebar = ({ isOpen, darkTheme, setDarkTheme, handleSignOut, user }) => {
  const toggleTheme = () => {
    setDarkTheme((s) => !s);
  };

  return (
    <div
      className={`fixed top-12 right-0 w-64 bg-gray-900 text-white transform transition-transform duration-300 z-40 shadow-xl
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      style={{
        height: "calc(100% - 3rem)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* top links */}
      <nav className="p-6 mt-6">
        <ul className="space-y-6">
          <li>
            <Link
              to="/dashboard"
              className="block font-semibold text-lg hover:text-indigo-400 transition-colors"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/tasks"
              className="block font-semibold text-lg hover:text-indigo-400 transition-colors"
            >
              Tasks
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="block font-semibold text-lg hover:text-indigo-400 transition-colors"
            >
              About
            </Link>
          </li>
        </ul>
      </nav>

      {/* bottom: theme + sign out */}
      <div className="p-4 border-t border-gray-700 space-y-4">
        {/* Theme toggle */}
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={toggleTheme}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && toggleTheme()}
        >
          <span className="font-semibold text-lg">Theme</span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleTheme();
            }}
            className={`relative w-16 h-8 flex items-center rounded-full transition-colors duration-300 ${
              darkTheme ? "bg-gray-600" : "bg-yellow-400"
            }`}
            aria-label="Toggle theme"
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
          </button>
        </div>

        {/* Sign Out */}
        {user ? (
          <button
            onClick={handleSignOut}
            className="w-full bg-red-500 py-2 rounded text-lg font-semibold hover:bg-red-600 transition"
          >
            Sign Out
          </button>
        ) : (
          <div className="text-sm text-gray-400">Not signed in</div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
