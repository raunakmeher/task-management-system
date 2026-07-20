import api from "../api/axios";

export const getCommentsByTaskId = async (taskId) => {
  const response = await api.get(`/comments/task/${taskId}`);
  return response.data;
};

export const addComment = async (payload) => {
  const response = await api.post("/comments", payload);
  return response.data;
};
