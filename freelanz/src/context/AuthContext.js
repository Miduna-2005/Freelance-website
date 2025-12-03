import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const trimmedPassword = password.trim();
      console.log("Attempting login with:", { email: normalizedEmail, password: trimmedPassword });

      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: normalizedEmail,
        password: trimmedPassword,
      });
      console.log("Login response:", response.data);

      if (response.data.message === "Login successful") {
        const userData = {
          id: response.data.id,
          name: response.data.name,
          token: response.data.token, // Store token
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        console.log("User logged in successfully:", userData);
        return true;
      }

      console.warn("Login failed with message:", response.data.message);
      return false;
    } catch (err) {
      console.error("Login error:", {
        message: err.response ? err.response.data.message : err.message,
        status: err.response ? err.response.status : "No response",
        details: err.response ? err.response.data : err,
      });
      return false;
    }
  };

  const signup = async (fullName, email, password, role = "client") => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const trimmedPassword = password.trim();
      const trimmedFullName = fullName.trim();
      console.log("Sending signup data:", {
        fullName: trimmedFullName,
        email: normalizedEmail,
        password: trimmedPassword,
        role,
      });

      const response = await axios.post("http://localhost:5000/api/auth/signup", {
        fullName: trimmedFullName,
        email: normalizedEmail,
        password: trimmedPassword,
        role,
      });
      console.log("Signup response:", response.data);

      if (response.data.message === "User created successfully") {
        console.log("Signup successful, user ID:", response.data.id);
        return true;
      }
      if (response.data.message === "Email already exists") {
        console.error("Signup failed: Email already exists");
        return false;
      }
      console.warn("Signup failed with unexpected response:", response.data.message);
      return false;
    } catch (err) {
      console.error("Signup error:", {
        message: err.response ? err.response.data.message : err.message,
        status: err.response ? err.response.status : "No response",
        details: err.response ? err.response.data : err,
      });
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    console.log("User logged out");
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      console.log("Restored user from localStorage:", JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);