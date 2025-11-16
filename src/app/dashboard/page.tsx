"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Spinner from "@/components/Spinner";
import TaskCard from "@/components/TaskCard";
import CreateTaskForm from "@/components/CreateTaskForm";
import EditTaskModal from "@/components/EditTaskModal";
import { useAuth } from "@/lib/auth/useAuth";
import { useTasks } from "@/lib/hooks/useTasks";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const {
    tasks,
    meta,
    loading,
    page,
    setPage,
    limit,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    createNew,
    saveEdit,
    remove,
    toggle,
  } = useTasks(1, 10);

  const [creating, setCreating] = useState(false);
  const [editingTask, setEditingTask] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  if (authLoading) {
    return <div className="w-full min-h-screen flex items-center justify-center bg-gray-900 text-gray-50"><Spinner /></div>;
  }

  const totalPages = Math.max(1, Math.ceil((meta?.total || 0) / limit));

  async function handleCreate(title: string, description: string) {
    setCreating(true);
    try {
      await createNew(title, description);
      setCreating(false);
    } catch (e) {
      console.error(e);
      setCreating(false);
    }
  }

  function openEdit(task: any) {
    setEditingTask(task);
    setEditTitle(task.title || "");
    setEditDescription(task.description || "");
  }

  async function handleSaveEdit() {
    if (!editingTask) return;
    setSavingEdit(true);
    try {
      await saveEdit(editingTask.id, { title: editTitle, description: editDescription });
      setEditingTask(null);
    } catch (e) {
      console.error(e);
    } finally {
      setSavingEdit(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Navbar />
      <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
        <h1 className="text-3xl font-bold text-gray-50 border-b border-gray-700/50 pb-3">Welcome, {user?.name || user?.email} 👋</h1>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center gap-3 p-4 bg-gray-800/80 rounded-xl shadow-lg border border-gray-700/50">
          <input
            type="text"
            placeholder="Search tasks..."
            className="w-full p-3 border border-gray-700 rounded-lg bg-gray-700/50 text-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
          <select
            className="p-3 border border-gray-700 rounded-lg bg-gray-700/50 text-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 w-full sm:w-auto appearance-none pr-8"
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          >
            <option value="">All Statuses</option>
            <option value="TODO">TO DO</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
        </div>

        {/* Create */}
        <CreateTaskForm onCreate={handleCreate} creating={creating} />

        {/* Task list */}
        <h2 className="text-2xl font-semibold text-gray-50">Task List ({meta?.total || 0})</h2>

        {loading ? <Spinner /> : (
          <>
            <div className="space-y-4">
              {tasks.length === 0 ? (
                <p className="text-gray-500 p-4 bg-gray-800/80 rounded-xl border border-gray-700/50">No tasks found matching your current filters.</p>
              ) : tasks.map((task: any) => (
                <TaskCard key={task.id} task={task} onToggle={toggle} onEdit={openEdit} onDelete={remove} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className={`px-4 py-2 rounded-lg font-medium transition duration-200 text-sm ${page <= 1 ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white"}`}
              >
                Previous
              </button>

              <span className="text-gray-400 text-sm">Page <span className="font-bold text-gray-50">{page}</span> of <span className="font-bold text-gray-50">{totalPages}</span></span>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition duration-200 text-sm ${page >= totalPages ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white"}`}
              >
                Next
              </button>
            </div>
          </>
        )}

        {/* Edit Modal */}
        <EditTaskModal
          editingTask={editingTask}
          open={!!editingTask}
          title={editTitle}
          description={editDescription}
          onClose={() => setEditingTask(null)}
          onChangeTitle={setEditTitle}
          onChangeDescription={setEditDescription}
          onSave={handleSaveEdit}
          saving={savingEdit}
        />
      </div>
    </div>
  );
}
