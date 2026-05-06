

import React, { createContext, useContext, useState, useCallback } from 'react';

export type UserRole = 'admin' | 'user';

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  course?: string;
  domains?: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (data: any) => Promise<string | true>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('ticrm_user');
    return stored ? JSON.parse(stored) : null;
  });

  // ================= REGISTER =================
  const register = useCallback(async (data: any): Promise<string | true> => {
    try {
      // const res = await fetch("http://localhost:5000/api/auth/register", {
      const res = await fetch("http://localhost:5000/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (!res.ok) {
        console.log("REGISTER ERROR:", result.message);
        return result.message;
      }

      return true;

    } catch (error) {
      return "Something went wrong";
    }
  }, []);

  // ================= LOGIN =================
  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        console.log("LOGIN ERROR:", data.message);
        return { ok: false, error: data.message };
      }

      // ✅ store token
      localStorage.setItem("token", data.token);

      // ✅ store logged user
      setUser(data.user);
      localStorage.setItem("ticrm_user", JSON.stringify(data.user));

      // 🔥 IMPORTANT FIX FOR DASHBOARD
      const dashboardUser = {
        ...data.user,
        role: data.user.role === "admin" ? "admin" : "user", // normalize role
        converted: true,
        status: "Training",
        joinDate: new Date().toISOString()
      };

      localStorage.setItem("ticrm_users", JSON.stringify([dashboardUser]));

      return { ok: true };

    } catch (error) {
      return { ok: false, error: "Something went wrong" };
    }
  }, []);

  // ================= LOGOUT =================
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("ticrm_user");
    localStorage.removeItem("token");
    localStorage.removeItem("ticrm_users");
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}