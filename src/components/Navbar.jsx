import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ setIsSidebarOpen, isSidebarOpen }) => {
  return (
    <nav
      className="bg-gray-800 px-4 py-3 flex items-center justify-between fixed top-0 right-0 left-0 z-50"
      style={{ height: "3rem" }}
    >
      <div className="flex items-center">
        <Link to="/home" className="text-white text-xl font-bold">
          <h1 className="text-4xl font-extrabold text-white bg-clip-text">
            TrailBlazer
          </h1>

        </Link>
      </div>

      <div>
        <button
          onClick={() => setIsSidebarOpen((s) => !s)}
          className="text-gray-300 hover:text-white focus:outline-none"
          aria-label={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        >
          {isSidebarOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
