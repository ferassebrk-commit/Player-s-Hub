import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [activeLeague, setActiveLeague] = useState('Premier League');

  return (
    <AppContext.Provider value={{ isDemoMode, setIsDemoMode, activeLeague, setActiveLeague }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppContext;