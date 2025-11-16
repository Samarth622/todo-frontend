"use client";

import React, { useState } from "react";

export default function CreateTaskForm({ onCreate, creating }: { onCreate: (title: string, description: string) => Promise<void>; creating: boolean; }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title) return;
    await onCreate(title, description);
    setTitle("");
    setDescription("");
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-gray-800/80 rounded-xl shadow-lg border border-gray-700/50 flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-gray-50">Add New Task</h2>

      <input
        type="text"
        placeholder="Task title (Required)"
        className="p-3 border border-gray-700 rounded-lg bg-gray-700/50 text-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description (optional)"
        rows={3}
        className="p-3 border border-gray-700 rounded-lg bg-gray-700/50 text-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 resize-none"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        type="submit"
        disabled={creating || title.length === 0}
        className={`px-4 py-3 font-semibold rounded-lg transition-all duration-300 transform
          ${creating || title.length === 0 ? 'bg-green-800 cursor-not-allowed opacity-75 text-white' : 'bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-500/30'}`}
      >
        {creating ? 'Adding Task...' : 'Add Task'}
      </button>
    </form>
  );
}
