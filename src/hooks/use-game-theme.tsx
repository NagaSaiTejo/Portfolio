'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'cyberpunk' | 'fantasy' | 'fps';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('cyberpunk');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={`theme-root transition-colors duration-1000 ${theme}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useGameTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useGameTheme must be used within ThemeProvider');
  return context;
}
