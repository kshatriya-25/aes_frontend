// src/providers/AuthProvider.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '@/api/apiClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('authToken'));
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);

  useEffect(() => {
    localStorage.setItem('authToken', token || '');
    setIsAuthenticated(!!token);

    const interceptor = apiClient.interceptors.request.use(config => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ username: payload.username, permissions: payload.permissions });
      } catch (e) {
        console.error("Failed to decode token", e);
        handleLogout();
      }
    } else {
      setUser(null);
    }

    return () => {
      apiClient.interceptors.request.eject(interceptor);
    };
  }, [token]);

  const handleLoginSuccess = (newToken) => {
    setToken(newToken);
  };
  
  const handleLogout = () => {
    setToken(null);
  };

  const value = { token, user, isAuthenticated, handleLoginSuccess, handleLogout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};