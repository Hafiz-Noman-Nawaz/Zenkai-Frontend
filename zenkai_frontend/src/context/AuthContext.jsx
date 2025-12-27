import React, { createContext, useState, useEffect } from "react";
import api from "../api/client";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("zenkai_user");
    const token = localStorage.getItem("zenkai_token");
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("zenkai_user", JSON.stringify(data));
      localStorage.setItem("zenkai_token", data.token);
      setUser(data);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      setError(msg);
      return { success: false, message: msg };
    }
  };

  const register = async (name, email, password) => {
    setError(null);
    try {
      const { data } = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem("zenkai_user", JSON.stringify(data));
      localStorage.setItem("zenkai_token", data.token);
      setUser(data);
      return { success: true };
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      return { success: false, message: err.response?.data?.message };
    }
  };

  // ADDED: Google Login
  const googleLogin = async (token) => {
    setError(null);
    try {
      const { data } = await api.post("/auth/google", { token });
      localStorage.setItem("zenkai_user", JSON.stringify(data));
      localStorage.setItem("zenkai_token", data.token);
      setUser(data);
      return { success: true };
    } catch (err) {
      setError(err.response?.data?.message || "Google Login failed");
      return { success: false, message: err.response?.data?.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("zenkai_user");
    localStorage.removeItem("zenkai_token");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, googleLogin, logout, loading, error }}
    >
      {children}
    </AuthContext.Provider>
  );
};
