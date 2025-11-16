/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useCallback } from "react";
import { getTasks, createTask, updateTask, deleteTask, toggleTask } from "@/lib/api/tasks";

export function useTasks(initialPage = 1, initialLimit = 10) {
  const [tasks, setTasks] = useState<any[]>([]);
  const [meta, setMeta] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(initialPage);
  const [limit] = useState<number>(initialLimit);
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const load = useCallback(async (p = page, s = search, st = statusFilter) => {
    setLoading(true);
    try {
      const res = await getTasks({ page: p, limit, search: s, status: st || undefined });
      setTasks(res.items || []);
      setMeta(res.meta || {});
    } catch (e) {
      console.error("useTasks load error:", e);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, statusFilter]);

  useEffect(() => {
    load(page, search, statusFilter);
  }, [load, page, search, statusFilter]);

  async function createNew(title: string, description: string) {
    await createTask({ title, description, status: "TODO" });
    setPage(1);
    await load(1, search, statusFilter);
  }

  async function saveEdit(id: number, data: { title?: string; description?: string; status?: string }) {
    await updateTask(id, data);
    await load(page, search, statusFilter);
  }

  async function remove(id: number) {
    await deleteTask(id);
    // if last item on page was deleted, ensure page won't be out of range
    const newTotal = (meta.total || 0) - 1;
    const maxPage = Math.max(1, Math.ceil(newTotal / limit));
    if (page > maxPage) setPage(maxPage);
    await load(page > maxPage ? maxPage : page, search, statusFilter);
  }

  async function toggle(id: number) {
    await toggleTask(id);
    await load(page, search, statusFilter);
  }

  return {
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
    load,
    createNew,
    saveEdit,
    remove,
    toggle,
  };
}
