import api from "../api/axios";

export const getCommentsByTaskId = async (taskId) => {
  const response = await api.get(`/comments/task/${taskId}`);
  return response.data;
};

export const addComment = async (payload) => {
  const formData = new FormData();
  formData.append("taskId", payload.taskId);
  formData.append("comment", payload.comment);

  if (payload.file) {
    formData.append("file", payload.file);
  }

  const response = await api.post("/comments", formData);
  return response.data;
};
