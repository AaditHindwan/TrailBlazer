import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ProgressSection = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section id="progress" className="w-full max-w-2xl mb-12">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Task Progress</h2>

      <div className="bg-gray-900 dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-700 flex flex-col items-center">
        <p className="text-lg font-medium text-gray-200 mb-4">
          {completedTasks} of {totalTasks} tasks completed
        </p>

        {/* Circular Progress */}
        <div className="w-40 h-40">
          <CircularProgressbar
            value={progressPercent}
            text={`${progressPercent}%`}
            styles={buildStyles({
              textColor: "#fff",
              pathColor: "#8b5cf6", // Violet-500
              trailColor: "#374151", // Gray-700
            })}
          />
        </div>
      </div>
    </section>
  );
};

export default ProgressSection;
