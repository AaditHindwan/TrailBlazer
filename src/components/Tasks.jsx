import React, { useState } from "react";
import TasksSection from "./TasksSection";
import ProgressSection from "./ProgressSection";
import imageLogo from "../assets/image.png"; // ✅ Import logo

const Tasks = ({ user }) => {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="flex flex-col items-center min-h-screen text-center px-4 pt-20 font-sans">
      {/* Header */}
      <section className="w-full max-w-5xl mb-12">
        <div className="relative bg-gray-800 dark:bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-8 flex flex-col items-center justify-center gap-6">
          {/* ✅ Logos in header corners */}
          <img
            src={imageLogo}
            alt="Logo"
            className="absolute top-3 left-3 w-20 h-25 opacity-100 drop-shadow-md"
          />
          <img
            src={imageLogo}
            alt="Logo"
            className="absolute top-3 right-3 w-20 h-25 opacity-100 drop-shadow-md"
          />

          <div className="text-center">
            <h1 className="text-4xl font-extrabold mb-3 text-gray-300">
              My Tasks
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-gray-300">
              Manage your tasks, track progress, and stay on top of your goals!
            </p>
          </div>
        </div>
      </section>

      {/* Tasks + Progress */}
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

export default Tasks;
