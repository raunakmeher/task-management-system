import api from "../api/axios";

export const getTaskHistory = async (taskId) => {
  const response = await api.get(`/history/task/${taskId}`);
  return response.data;
};
