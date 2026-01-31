import { useState, useEffect } from "react";
import { AuthContext } from "./authContext";

const API_BASE_URL = "http://localhost:8080";

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: null,
    loading: true,
  });

  const login = (role) => {
    setAuth({
      isAuthenticated: true,
      role,
      loading: false,
    });
  };

  const logout = () => {
    setAuth({
      isAuthenticated: false,
      role: null,
      loading: false,
    });
  };

  useEffect(() => {
    fetch(`${API_BASE_URL}/auth/me`, {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data) {
          login(data.role.replace("ROLE_", ""));
        } else {
          setAuth({
            isAuthenticated: false,
            role: null,
            loading: false,
          });
        }
      })
      .catch(() => {
        setAuth({
          isAuthenticated: false,
          role: null,
          loading: false,
        });
      });
  }, []);

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
