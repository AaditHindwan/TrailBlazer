import React, { useState, useEffect } from "react";

const TasksSection = ({ user, onTasksChange }) => {
  const storageKey = user?.email ? "tasks_" + user.email : null;

  const [tasks, setTasks] = useState(() => {
    if (!storageKey) return [];
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (!storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(tasks));
    onTasksChange(tasks);
  }, [tasks, storageKey, onTasksChange]);

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask, completed: false, priority: false },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) =>
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const togglePriority = (id) =>
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, priority: !t.priority } : t))
    );

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const clearAll = () => setTasks([]);

  const sortedTasks = [...tasks].sort((a, b) => b.priority - a.priority);

  return (
    <section id="tasks" className="w-full max-w-2xl mb-12">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
        Add/Manage your Tasks
      </h2>

      <div className="rounded-2xl shadow-lg bg-gray-800 dark:bg-gray-900 p-6 border border-gray-700">
        {/* Add Task */}
        <div className="flex items-center w-full mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Enter a new task..."
            className="flex-1 bg-gray-800 dark:bg-gray-700 px-3 py-2 rounded-l-lg focus:outline-none text-gray-100"
          />
          <button
            onClick={addTask}
            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-r-lg text-white font-medium"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          {tasks.length === 0 && (
            <p className="font-medium text-gray-400 text-center">
              No tasks yet. Add one above! 🚀
            </p>
          )}

          {sortedTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between px-4 py-3 rounded-lg bg-gray-800 dark:bg-gray-700 border border-gray-600"
            >
              <div
                className={`flex-1 text-left cursor-pointer ${
                  task.completed
                    ? "line-through text-gray-500 dark:text-gray-400"
                    : "text-gray-100"
                }`}
                onClick={() => toggleTask(task.id)}
              >
                {task.text}
              </div>

              <div className="flex space-x-2 items-center">
                <button
                  onClick={() => togglePriority(task.id)}
                  className={`text-xl rounded-full px-3 py-1 ${
                    task.priority
                      ? "text-yellow-400 bg-gray-700 hover:bg-gray-600"
                      : "text-gray-400 hover:text-yellow-300 bg-gray-700 hover:bg-gray-600"
                  }`}
                  title="Mark as Priority"
                >
                  ★
                </button>

                <button
                  onClick={() => toggleTask(task.id)}
                  className="bg-blue-500 hover:bg-blue-700 px-3 py-1 rounded-full text-white text-sm"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full text-white text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {tasks.length > 0 && (
          <div className="mt-4 text-right">
            <button
              onClick={clearAll}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-full text-white font-medium"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Custom Scrollbar */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937; /* gray-800 */
          border-radius: 9999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #4f46e5; /* indigo-600 */
          border-radius: 9999px;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #4f46e5 #1f2937;
        }
      `}</style>
    </section>
  );
};

export default TasksSection;
