/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useEffect } from "react";
import Loader from "@/components/Loader";
import { createContext, useContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Cookie from "js-cookie";
import { useRouter } from "next/navigation";

interface AppProviderType {
  isLoading: boolean;
  authToken: string | null;
  logout: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
    password_confirmation: string
  ) => Promise<void>;
}

const AppContext = createContext<AppProviderType | undefined>(undefined);

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}`;
export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authToken, setAuthToken] = useState<string | null>(null);

  useEffect(() => {
    const token = Cookie.get("authToken");
    if (token) {
      setAuthToken(token);
    } else {
      router.push("/auth");
    }
    setIsLoading(false);
  }, []);
  const router = useRouter();
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
      });
      if (response.data.status) {
        Cookie.set("authToken", response.data.token, {
          expires: 7, // Expires in 7 days
        });
        toast.success("Login successful!");
        setAuthToken(response.data.token);
        router.push("/dashboard");
      } else {
        toast.error("Login failed. Please check your credentials.");
      }

      console.log("Login response:", response.data);
    } catch (error) {
      toast.error("Login failed.");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    password_confirmation: string
  ) => {
    setIsLoading(true);
    // Simulate API call
    try {
      const response = await axios.post(`${API_URL}/register`, {
        name,
        email,
        password,
        password_confirmation,
      });
      toast.success("Registration successful!");
      console.log("Registration response:", response.data);
    } catch (error) {
      toast.error("Registration failed.");
      console.error("Registration error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setAuthToken(null);
    Cookie.remove("authToken");
    setIsLoading(false);
    toast.success("Logged out successfully!");
    router.push("/auth");
  };

  return (
    <AppContext.Provider
      value={{ login, register, isLoading, authToken, logout }}
    >
      {isLoading ? <Loader /> : children}
    </AppContext.Provider>
  );
};

export const myAppHook = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("myAppHook must be used within an AppProvider");
  }
  return context;
};
