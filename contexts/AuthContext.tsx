"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  configKey: string | null;
  isAuthenticated: boolean;
  hasConfigKey: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  setConfigurationKey: (key: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [configKey, setConfigKey] = useState<string | null>(null);

  // Load auth state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("stackguard_user");
    const storedKey = localStorage.getItem("stackguard_config_key");
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedKey) {
      setConfigKey(storedKey);
    }
  }, []);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call - In production, this would be a real API call
    const storedUsers = localStorage.getItem("stackguard_users");
    const users = storedUsers ? JSON.parse(storedUsers) : [];
    
    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (user) {
      const userData = { email: user.email, name: user.name };
      setUser(userData);
      localStorage.setItem("stackguard_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signUp = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    // Simulate API call - In production, this would be a real API call
    const storedUsers = localStorage.getItem("stackguard_users");
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    // Check if user already exists
    if (users.find((u: any) => u.email === email)) {
      return false;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("stackguard_users", JSON.stringify(users));

    const userData = { email, name };
    setUser(userData);
    localStorage.setItem("stackguard_user", JSON.stringify(userData));
    return true;
  };

  const setConfigurationKey = (key: string) => {
    setConfigKey(key);
    localStorage.setItem("stackguard_config_key", key);
  };

  const signOut = () => {
    setUser(null);
    setConfigKey(null);
    localStorage.removeItem("stackguard_user");
    localStorage.removeItem("stackguard_config_key");
  };

  const value = {
    user,
    configKey,
    isAuthenticated: !!user,
    hasConfigKey: !!configKey,
    signIn,
    signUp,
    setConfigurationKey,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
