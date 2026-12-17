import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext({
  admin: null,
  authLoading: true,
  login: async () => {},
  logout: async () => {},
  checkAuth: async () => {},
});

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      setAuthLoading(true);
      const { data } = await api.get('/auth/me');
      setAdmin(data?.data || null);
    } catch {
      setAdmin(null);
      sessionStorage.removeItem('sm_admin_token');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    if (data?.data?.token) {
      sessionStorage.setItem('sm_admin_token', data.data.token);
    }
    setAdmin(data?.data?.admin || null);
    return data?.data?.admin;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      sessionStorage.removeItem('sm_admin_token');
      setAdmin(null);
    }
  };

  return (
    <AuthContext.Provider value={{ admin, authLoading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
