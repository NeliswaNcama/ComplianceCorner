import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { RouteKey, RouteParams } from '@/types';

interface NavigationContextType {
  route: RouteKey;
  routeParams: RouteParams;
  navigateTo: (route: RouteKey, params?: RouteParams) => void;
  goBack: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteKey>('login');
  const [routeParams, setRouteParams] = useState<RouteParams>({});
  const [history, setHistory] = useState<Array<{ route: RouteKey; params: RouteParams }>>([]);

  const navigateTo = (newRoute: RouteKey, params: RouteParams = {}) => {
    setHistory((prev) => [...prev, { route, params: routeParams }]);
    setRoute(newRoute);
    setRouteParams(params);
  };

  const goBack = () => {
    if (history.length > 0) {
      const previous = history[history.length - 1];
      setRoute(previous.route);
      setRouteParams(previous.params);
      setHistory((prev) => prev.slice(0, -1));
    }
  };

  return (
    <NavigationContext.Provider value={{ route, routeParams, navigateTo, goBack }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
