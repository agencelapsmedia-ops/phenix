import { clearTokens, getTokens, login, loginWithGoogle, register } from '@/src/services/auth';
import { Role, User } from '@/src/types/core';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  loginEmail: (email: string, password: string) => Promise<void>;
  loginGoogle: (idToken: string) => Promise<void>;
  registerEmail: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  hasRole: (role: Role) => boolean;
  hasPermission: (permission: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Mock role assignment based on email for testing
const assignMockRole = (email: string): User => {
  let role: Role = 'CLIENT';
  let permissions: string[] = ['READ_OWN_DOCS'];

  if (email.includes('admin')) {
    role = 'ADMIN';
    permissions = ['ALL'];
  } else if (email.includes('distributor')) {
    role = 'DISTRIBUTOR';
    permissions = ['MANAGE_CLIENTS', 'VIEW_ALL_PRICES'];
  } else if (email.includes('pro')) {
    role = 'ELECTRICIAN';
    permissions = ['CREATE_QUOTES', 'VIEW_PRO_PRICES'];
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    email,
    name: email.split('@')[0],
    role,
    permissions,
  };
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      const { accessToken } = await getTokens();
      if (accessToken) {
        // In real app, we would decode token or fetch /me
        // For now, we restore a mock session
        setUser(assignMockRole('admin@phenix.com'));
      }
      setLoading(false);
    })();
  }, []);

  const loginEmail = async (email: string, password: string) => {
    setLoading(true);
    try {
      await login(email, password);
      setUser(assignMockRole(email));
    } finally {
      setLoading(false);
    }
  };

  const loginGoogle = async (idToken: string) => {
    setLoading(true);
    try {
      const res = await loginWithGoogle(idToken);
      setUser(assignMockRole(res.user.email));
    } finally {
      setLoading(false);
    }
  };

  const registerEmail = async (email: string, password: string, name?: string) => {
    setLoading(true);
    try {
      await register(email, password, name);
      setUser(assignMockRole(email));
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      setUser(null);
      await clearTokens();
    } finally {
      setLoading(false);
    }
  };

  const hasRole = (role: Role) => {
    if (!user) return false;
    if (user.role === 'ADMIN') return true; // Admin has all roles implicitly
    return user.role === role;
  };

  const hasPermission = (permission: string) => {
    if (!user) return false;
    if (user.permissions.includes('ALL')) return true;
    return user.permissions.includes(permission);
  };

  const value = useMemo(
    () => ({ user, loading, loginEmail, loginGoogle, registerEmail, logout, hasRole, hasPermission }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

