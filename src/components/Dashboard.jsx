import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import images from assets folder
import image1 from "../assets/1.png";
import image2 from "../assets/2.png";
import image3 from "../assets/3.png";

const carouselImages = [
  { src: image1, alt: "Organize your tasks efficiently" },
  { src: image2, alt: "Track your progress easily" },
  { src: image3, alt: "Stay productive every day" },
];

const Dashboard = ({ user }) => {
  const storageKey = user?.email ? "tasks_" + user.email : null;

  // ✅ LOCAL STORAGE SYNC
  const [tasks, setTasks] = useState(() => {
    if (!storageKey) return [];
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : [];
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [note, setNote] = useState("");
  const [isEditing, setIsEditing] = useState(true);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === carouselImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!storageKey) return;
    const stored = localStorage.getItem(storageKey);
    setTasks(stored ? JSON.parse(stored) : []);
  }, [storageKey]);

  return (
    <div className="flex flex-col items-center min-h-screen text-center px-4 pt-20 font-sans">
      {/* Welcome Section */}
      <section id="home" className="mb-16 w-full max-w-5xl">
        <div className="bg-gray-800 dark:bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-8 flex flex-col items-center justify-center gap-6">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold mb-3 text-gray-300">
              Welcome, {user?.displayName || "Guest"}
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-gray-300">
              This is your personal hub for managing tasks, tracking progress,
              and staying on top of your goals every day. Let’s make things happen!
            </p>
          </div>
        </div>
      </section>

      {/* Why TrailBlazer + Carousel */}
      <section className="w-full max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-8">
          <div className="md:w-5/12 text-left -translate-x-4">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
              Why TrailBlazer?
            </h2>
            <p
              className="text-lg md:text-2xl leading-relaxed"
              style={{ maxWidth: "500px" }}
            >
              TrailBlazer helps you stay on top of your daily goals. Add, complete,
              and delete tasks quickly. Switch between dark and light mode, and stay
              productive effortlessly!
            </p>
          </div>

          <div className="md:w-5/12 relative flex items-center justify-center group translate-x-4">
            <img
              src={carouselImages[currentIndex].src}
              alt={carouselImages[currentIndex].alt}
              className="w-full h-auto rounded-2xl object-cover shadow-md cursor-pointer"
              draggable={false}
              onClick={nextImage}
            />
          </div>
        </div>
      </section>

      {/* Task Stats + Sticky Note */}
      <section className="w-full max-w-5xl mt-24 flex flex-col md:flex-row items-start gap-6 mb-12">
        {/* Left: 2x2 Task Stats Grid */}
        <div className="grid grid-cols-2 gap-6 md:w-6/12">
          <div className="bg-blue-500 text-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-2">Total Tasks</h3>
            <p className="text-2xl font-semibold">{tasks.length}</p>
          </div>
          <div className="bg-blue-600 text-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-2">Pending Tasks</h3>
            <p className="text-2xl font-semibold">
              {tasks.filter((t) => !t.completed).length}
            </p>
          </div>
          <div className="bg-blue-700 text-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-2">Completed Tasks</h3>
            <p className="text-2xl font-semibold">
              {tasks.filter((t) => t.completed).length}
            </p>
          </div>
          <div className="bg-blue-800 text-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-2">Prioritised Tasks</h3>
            <p className="text-2xl font-semibold">
              {tasks.filter((t) => t.priority).length}
            </p>
          </div>
        </div>

        {/* Right: Sticky Note + "Take me to My Tasks" below */}
        <div className="md:w-6/12 flex flex-col gap-2">
          <div
            className="bg-violet-400 dark:bg-violet-700 border border-violet-500 rounded-xl shadow-md flex flex-col p-6"
            style={{ flex: "0 0 80%" }}
          >
            <h3 className="text-2xl font-bold mb-2 text-gray-300">Add a Quick Note!</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  setIsEditing(false);
                }
              }}
              disabled={!isEditing}
              placeholder="Write your note here..."
              className="w-full h-full resize-none p-3 rounded-md text-gray-900 dark:text-gray-200 bg-violet-200 dark:bg-violet-600 focus:outline-none custom-scrollbar"
            />
            <button
              className="mt-2 bg-violet-600 dark:bg-violet-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-violet-700 dark:hover:bg-violet-600 transition"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
          </div>
          <Link
            to="/tasks"
            className="font-bold text-lg md:text-xl text-center hover:underline flex-1 flex items-center justify-center mt-3"
          >
            Take me to My Tasks
          </Link>
        </div>

        {/* Violet Scrollbar CSS */}
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #6b21a8;
            border-radius: 9999px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: #d8b4fe;
            border-radius: 9999px;
          }
          .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #d8b4fe #6b21a8;
          }
        `}</style>
      </section>
    </div>
  );
};

export default Dashboard;
