import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as authService from '../services/auth';
import { registerUnauthorizedHandler } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authenticated, setAuthenticated] = useState(() => authService.isAuthenticated());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setAuthenticated(false);
    });
  }, []);

  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login(username, password);
      if (data.success && data.token) {
        setAuthenticated(true);
        return { success: true };
      }
      throw new Error(data.message || "Invalid credentials");
    } catch (err) {
      setError(err.message || "Failed to log in");
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setAuthenticated(false);
  }, []);

  return React.createElement(
    AuthContext.Provider,
    {
      value: {
        authenticated,
        loading,
        error,
        login,
        logout,
      },
    },
    children
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
