import api from "./auth"; // uses axios instance with refresh logic

export async function getTasks(options?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const params: any = {};

  if (options?.page) params.page = options.page;
  if (options?.limit) params.limit = options.limit;
  if (options?.status) params.status = options.status;
  if (options?.search) params.search = options.search;

  const res = await api.get("/tasks", { params });
  return res.data;
}

export async function getTask(id: number) {
  const res = await api.get(`/tasks/${id}`);
  return res.data;
}

export async function createTask(data: {
  title: string;
  description?: string;
  status?: "TODO" | "IN_PROGRESS" | "DONE";
}) {
  const res = await api.post("/tasks", data);
  return res.data;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updateTask(id: number, data: any) {
  const res = await api.patch(`/tasks/${id}`, data);
  return res.data;
}

export async function deleteTask(id: number) {
  const res = await api.delete(`/tasks/${id}`);
  return res.data;
}

export async function toggleTask(id: number) {
  const res = await api.post(`/tasks/${id}/toggle`);
  return res.data;
}
