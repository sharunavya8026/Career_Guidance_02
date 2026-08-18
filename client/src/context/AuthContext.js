import React, { createContext, useContext, useEffect, useState } from 'react';
import { getProfile } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      getProfile()
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
        });
    }
  }, []);

  const login = (authToken, profile, rememberEmail = false) => {
    localStorage.setItem('token', authToken);
    if (rememberEmail && profile?.email) {
      localStorage.setItem('rememberedEmail', profile.email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }
    setToken(authToken);
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
