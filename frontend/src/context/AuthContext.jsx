import { createContext, useContext, useMemo, useState } from "react";
import {
  startInactivityTimer,
  stopInactivityTimer,
} from "../utils/sessionManager";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [role, setRole] = useState(() => localStorage.getItem("role"));
  const [name, setName] = useState(() => localStorage.getItem("name"));

  const login = (authData) => {
    localStorage.setItem("token", authData.token);
    localStorage.setItem("role", authData.role);
    localStorage.setItem("name", authData.name);

    setToken(authData.token);
    setRole(authData.role);
    setName(authData.name);

    startInactivityTimer();
  };

  const logout = () => {
    stopInactivityTimer();

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    setToken(null);
    setRole(null);
    setName(null);
  };

  const value = useMemo(
    () => ({
      token,
      role,
      name,
      isAuthenticated: Boolean(token),
      isAdmin: role?.toUpperCase() === "ADMIN",
      login,
      logout,
    }),
    [token, role, name],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
