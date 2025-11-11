import React, { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { NavigationProvider } from './NavigationContext';
import { AppStateProvider } from './AppStateContext';

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <AppStateProvider>
      <AuthProvider>
        <NavigationProvider>{children}</NavigationProvider>
      </AuthProvider>
    </AppStateProvider>
  );
}
