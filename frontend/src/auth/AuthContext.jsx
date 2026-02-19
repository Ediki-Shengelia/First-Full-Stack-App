import { createContext, useEffect, useState } from "react";
import api from "../lib/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.get("/user"); // must be protected by auth:sanctum
        setUser(res.data);
      } catch (e) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false); // ✅ only loading here
      }
    }

    loadUser();
  }, []);

  async function login(payload) {
    const res = await api.post("/login", payload);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
  }

  async function register(payload) {
    const res = await api.post("/register", payload);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
  }

  async function logout() {
    try {
      await api.post("/logout");
    } catch {}
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
