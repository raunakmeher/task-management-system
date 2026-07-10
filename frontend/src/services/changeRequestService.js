import api from "../api/axios";

export const createTaskRequest = async (payload) => {
  const response = await api.post("/change-requests/task", payload);
  return response.data;
};

export const assignTaskRequest = async (payload) => {
  const response = await api.post("/change-requests/assign", payload);
  return response.data;
};

export const updateStatusRequest = async (payload) => {
  const response = await api.post("/change-requests/status", payload);
  return response.data;
};

export const getMyRequests = async () => {
  const response = await api.get("/change-requests/my");
  return response.data;
};

export const getPendingRequests = async () => {
  const response = await api.get("/change-requests/pending");
  return response.data;
};

export const approveRequest = async (requestId) => {
  const response = await api.put(`/change-requests/${requestId}/approve`);
  return response.data;
};

export const rejectRequest = async (requestId, remarks = "") => {
  const response = await api.put(`/change-requests/${requestId}/reject`, { remarks });
  return response.data;
};
