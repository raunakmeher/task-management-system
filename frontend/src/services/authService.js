import authApi from "../api/authAxios";

export const login = async (payload) => {
  const response = await authApi.post("/login", payload);
  return response.data;
};

export const register = async (payload) => {
  const response = await authApi.post("/register", payload);
  return response.data;
};
