"use client";

import React from "react";

type Task = {
  id: number;
  title: string;
  description?: string | null;
  status: "TODO" | "IN_PROGRESS" | "DONE";
};

export default function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
}: {
  task: Task;
  onToggle: (id: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <div
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-800 rounded-xl shadow-lg border border-gray-700/50 hover:bg-gray-700/80 transition duration-200"
      role="article"
      aria-labelledby={`task-title-${task.id}`}
    >
      <div className="flex-grow min-w-0 pr-4 mb-3 sm:mb-0">
        <p id={`task-title-${task.id}`} className={`font-medium text-lg ${task.status === "DONE" ? "line-through text-gray-400" : "text-gray-50"}`}>
          {task.title}
        </p>
        <p className="text-sm text-gray-500 truncate">{task.description || "No description provided."}</p>
        <p className="text-xs mt-2 font-mono">
          Status:{" "}
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-semibold
              ${task.status === "DONE" ? "bg-green-800/50 text-green-400" : ""}
              ${task.status === "IN_PROGRESS" ? "bg-yellow-800/50 text-yellow-400" : ""}
              ${task.status === "TODO" ? "bg-red-800/50 text-red-400" : ""}`}
          >
            {task.status.replace("_", " ")}
          </span>
        </p>
      </div>

      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => onToggle(task.id)}
          className={`px-3 py-2 text-white rounded-lg font-medium transition duration-200 text-sm
            ${task.status === "DONE" ? "bg-yellow-600 hover:bg-yellow-700" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {task.status === "DONE" ? "Re-open" : "Complete"}
        </button>

        <button
          onClick={() => onEdit(task)}
          className="px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition duration-200 text-sm"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition duration-200 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
