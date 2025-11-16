"use client";

import React from "react";

export default function EditTaskModal({
  editingTask,
  open,
  title,
  description,
  onClose,
  onChangeTitle,
  onChangeDescription,
  onSave,
  saving,
}: {
  editingTask: any | null;
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  onChangeTitle: (v: string) => void;
  onChangeDescription: (v: string) => void;
  onSave: () => Promise<void>;
  saving: boolean;
}) {
  if (!open || !editingTask) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md space-y-4 shadow-2xl border border-gray-700">
        <h2 className="text-xl font-bold text-gray-50">Edit Task</h2>

        <input
          type="text"
          className="w-full p-3 border border-gray-700 rounded-lg bg-gray-700/50 text-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          value={title}
          onChange={(e) => onChangeTitle(e.target.value)}
        />

        <textarea
          rows={4}
          className="w-full p-3 border border-gray-700 rounded-lg bg-gray-700/50 text-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 resize-none"
          value={description}
          onChange={(e) => onChangeDescription(e.target.value)}
        />

        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-600 text-gray-400 hover:bg-gray-700/50 rounded-lg transition"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave()}
            disabled={saving}
            className={`px-4 py-2 font-semibold rounded-lg transition-all duration-300
              ${saving ? 'bg-blue-800 cursor-not-allowed opacity-75 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/30'}`}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
