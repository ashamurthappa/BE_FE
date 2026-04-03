/**
 * Theme Provider Component
 * Initializes and provides theme context
 */

import React, { useEffect } from 'react';
import { useThemeStore } from '@/store/theme.store';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { theme, getResolvedTheme } = useThemeStore();

  useEffect(() => {
    // Initialize theme on mount
    const resolvedTheme = getResolvedTheme();
    const isDark = resolvedTheme === 'dark';

    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    document.documentElement.setAttribute('data-theme', resolvedTheme);
  }, [theme, getResolvedTheme]);

  return <>{children}</>;
};
