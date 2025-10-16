"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { API_URL } from "@/app/congif";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const fetchUserById = async (token) => {
    try {
      const response = await fetch(`${API_URL}/user.php?path=me`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // send via header
        },
      });

      if (!response.ok) throw new Error("Failed to fetch User data");

      const result = await response.json();
      setUser(result?.user);
    } catch (error) {
      setUser(null);
      localStorage.removeItem("srpUserid");
    }
  };

  const login = (userData) => {
    setUser(userData);
    if (userData) {
      fetchUserById(userData);
      localStorage.setItem("srpUserid", userData);
    }
  };

  const logout = async () => {
    const token = localStorage.getItem("srpUserid");
    setUser(null);
    const response = await fetch(`${API_URL}/user.php?path=logout-all`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // send via header
      },
      body: JSON.stringify({ token }),
    });
   
    localStorage.removeItem("srpUserid");
    localStorage.removeItem("userId");
    localStorage.removeItem("userToken");
    window.location.href = "/";
  };

  useEffect(() => {
    const storedId = localStorage.getItem("srpUserid");
    if (storedId) {
      fetchUserById(storedId);
    }
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within an UserProvider");
  }
  return context;
};
