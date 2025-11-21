// src/contexts/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      try {
        // First, set user from localStorage (immediate UI update)
        setUser(JSON.parse(savedUser));
        
        // Then verify token is still valid (background check)
        // This might fail if backend is not running - that's OK
        try {
          const response = await authAPI.getCurrentUser();
          // Update with fresh data from server
          setUser(response);
          localStorage.setItem('user', JSON.stringify(response));
        } catch (verifyError) {
          // If verification fails but we have saved user, keep them logged in
          // The interceptor will handle actual auth failures
          console.log('[Auth] Token verification skipped (backend may be starting)');
        }
      } catch (error) {
        // Only logout if parse error (corrupted data)
        console.error('[Auth] Invalid saved user data:', error);
        logout();
      }
    }
    setLoading(false);
  };

  const login = (userData, token) => {
    console.log('[Auth] Logging in user:', userData);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    console.log('[Auth] Logging out user');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateUser = (userData) => {
    console.log('[Auth] Updating user data:', userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};