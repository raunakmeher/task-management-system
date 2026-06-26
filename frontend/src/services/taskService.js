import api from "../api/axios";

export const getTasks = async () => {
  const response = await api.get("/tasks");
  return response.data;
};

export const getTaskById = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

export const getTasksByUserId = async (userId) => {
  const response = await api.get(`/tasks/user/${userId}`);
  return response.data;
};

export const createTask = async (payload) => {
  const response = await api.post("/tasks", payload);
  return response.data;
};

export const assignTask = async (taskId, userId) => {
  const response = await api.put(`/tasks/${taskId}/assign/${userId}`);
  return response.data;
};

export const updateTaskStatus = async (taskId, status) => {
  const response = await api.put(`/tasks/${taskId}/status`, null, {
    params: { status },
  });
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await api.get("/tasks/dashboard");
  return response.data;
};