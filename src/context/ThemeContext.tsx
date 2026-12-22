import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppTheme } from '../types/solar';
import {
  persistThemeValue,
  resolveInitialTheme,
  toggleThemeValue
} from '../utils/themeUtils';

interface ThemeContextValue {
  theme: AppTheme;
  isDark: boolean;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  isDark: false,
  setTheme: () => {},
  toggleTheme: () => {}
});

function applyThemeToDocument(theme: AppTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>(() => {
    const storage = typeof window !== 'undefined' ? window.localStorage : null;
    const initial = resolveInitialTheme(storage);
    applyThemeToDocument(initial);
    return initial;
  });

  useEffect(() => {
    const storage = typeof window !== 'undefined' ? window.localStorage : null;
    persistThemeValue(theme, storage);
    applyThemeToDocument(theme);
  }, [theme]);

  const setTheme = (nextTheme: AppTheme) => {
    setThemeState(nextTheme);
  };

  const toggleTheme = () => {
    setThemeState((prev) => toggleThemeValue(prev));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        setTheme,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
