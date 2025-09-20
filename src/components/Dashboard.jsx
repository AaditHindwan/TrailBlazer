import React, { useState } from "react";
import TasksSection from "./TasksSection";
import ProgressSection from "./ProgressSection";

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
  const [tasks, setTasks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === carouselImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="flex flex-col items-center min-h-screen text-center px-4 pt-20 font-sans">
      {/* Welcome Section */}
      <section id="home" className="mb-16 w-full max-w-5xl">
        <h1 className="text-4xl font-extrabold mb-4">
          Welcome to your Dashboard, {user?.displayName || "Guest"}
        </h1>
        <p className="text-lg md:text-xl mb-8 leading-relaxed">
          Your personal hub for managing tasks, tracking progress, and staying
          motivated every day. Discover how easy it is to stay organized and
          productive with TrailBlazer.
        </p>

        {/* Why TrailBlazer + Carousel */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-8">
          {/* Text */}
          <div className="md:w-5/12 text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
              Why TrailBlazer?
            </h2>
            <p className="text-lg md:text-2xl leading-relaxed">
              TrailBlazer is designed to help you stay on top of your daily
              goals. Add, complete, and delete tasks with ease. Switch between
              dark and light mode depending on your mood, and stay productive!
            </p>
          </div>

          {/* Carousel */}
          <div className="md:w-5/12 relative flex items-center justify-center group">
            {/* Left Arrow */}
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-800 bg-white bg-opacity-40 rounded-full w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow hover:bg-opacity-70 hover:scale-110"
            >
              ‹
            </button>

            {/* Current Image */}
            <img
              src={carouselImages[currentIndex].src}
              alt={carouselImages[currentIndex].alt}
              className="w-full h-auto rounded-2xl object-cover shadow-md"
              draggable={false}
            />

            {/* Right Arrow */}
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-800 bg-white bg-opacity-40 rounded-full w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow hover:bg-opacity-70 hover:scale-110"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* Centralized Tasks & Progress Sections */}
      <div className="flex flex-col items-center w-full max-w-5xl space-y-12">
        <section className="w-full py-12 flex justify-center">
          <TasksSection user={user} onTasksChange={setTasks} />
        </section>

        <section className="w-full py-12 flex justify-center">
          <ProgressSection tasks={tasks} />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
