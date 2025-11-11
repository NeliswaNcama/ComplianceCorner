import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppStateContextType {
  roleSwitcherOpen: boolean;
  setRoleSwitcherOpen: (open: boolean) => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  return (
    <AppStateContext.Provider value={{ roleSwitcherOpen, setRoleSwitcherOpen }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
