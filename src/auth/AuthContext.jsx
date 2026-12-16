import { createContext, useContext, useEffect, useState } from "react";

import { apiFetch } from "../api/client";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (!token) {
      sessionStorage.removeItem("token");
      setCurrentUser(null);
      return;
    }
    sessionStorage.setItem("token", token);
    apiFetch("/users/me", { token })
      .then(setCurrentUser)
      .catch(() => setToken(null));
  }, [token]);

  const register = async (credentials) => {
    const newToken = await apiFetch("/users/register", { method: "POST", body: credentials });
    setToken(newToken);
  };

  const login = async (credentials) => {
    const newToken = await apiFetch("/users/login", { method: "POST", body: credentials });
    setToken(newToken);
  };

  const logout = () => setToken(null);

  const value = { token, currentUser, register, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}