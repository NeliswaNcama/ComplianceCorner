import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { RoleKey } from '@/types';
import { ROLES } from '@/constants/roles';

interface AuthContextType {
  activeRole: RoleKey;
  setActiveRole: (role: RoleKey) => void;
  hasPermission: (permission: string) => boolean;
  isLoggedIn: boolean;
  login: (role: RoleKey) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [activeRole, setActiveRole] = useState<RoleKey>('employee');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const hasPermission = (permission: string): boolean => {
    const role = ROLES.find((r) => r.key === activeRole);
    return role?.permissions.includes(permission) || false;
  };

  const login = (role: RoleKey) => {
    setActiveRole(role);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        activeRole,
        setActiveRole,
        hasPermission,
        isLoggedIn,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
