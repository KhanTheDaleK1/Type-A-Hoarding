import React, { useState } from 'react';
import { AuthContext, type User } from './auth-context';

const loadStoredUser = (token: string | null): User | null => {
  if (!token) return null;
  const savedUser = localStorage.getItem('auth_user');
  if (!savedUser) return null;
  try {
    return JSON.parse(savedUser) as User;
  } catch {
    localStorage.removeItem('auth_user');
    return null;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('auth_token'));
  const [user, setUser] = useState<User | null>(() => loadStoredUser(localStorage.getItem('auth_token')));

  const login = (email: string, newToken: string) => {
    const newUser: User = { id: crypto.randomUUID(), email };
    setUser(newUser);
    setToken(newToken);
    localStorage.setItem('auth_token', newToken);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
