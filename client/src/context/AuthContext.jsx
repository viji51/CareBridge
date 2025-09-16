import React, { createContext, useContext, useEffect, useState } from "react";
import { setAuthToken, api } from "../lib/api";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("cb_user")||"null"));
  const [token, setToken] = useState(() => localStorage.getItem("cb_token"));

  useEffect(() => setAuthToken(token), [token]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    setUser(data.user); setToken(data.token);
    localStorage.setItem("cb_user", JSON.stringify(data.user));
    localStorage.setItem("cb_token", data.token);
  };
  const signup = async (payload) => {
    const { data } = await api.post("/auth/signup", payload);
    // If the server returns a token (older behavior) we keep it, otherwise return the message
    if (data.token) {
      setUser(data.user); setToken(data.token);
      localStorage.setItem("cb_user", JSON.stringify(data.user));
      localStorage.setItem("cb_token", data.token);
    }
    return data;
  };
  const logout = () => {
    setUser(null); setToken(null);
    localStorage.removeItem("cb_user"); localStorage.removeItem("cb_token");
  };

  return <AuthCtx.Provider value={{ user, token, login, signup, logout }}>{children}</AuthCtx.Provider>;
}
