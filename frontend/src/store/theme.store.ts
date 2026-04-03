/**
 * Theme Store
 * Manages application theme state using Zustand
 */

import { create } from 'zustand';
import { logger } from '@/services/logger.service';

type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  getResolvedTheme: () => 'light' | 'dark';
}

const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getStoredTheme = (): Theme => {
  try {
    const stored = localStorage.getItem('app-theme') as Theme;
    return stored ?? 'system';
  } catch {
    return 'system';
  }
};

const applyTheme = (resolvedTheme: 'light' | 'dark') => {
  if (resolvedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  logger.info(`Theme applied: ${resolvedTheme}`);
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: getStoredTheme(),
  
  setTheme: (theme: Theme) => {
    try {
      localStorage.setItem('app-theme', theme);
      const resolvedTheme = theme === 'system' ? getSystemTheme() : theme;
      applyTheme(resolvedTheme);
      logger.info(`Theme set to: ${theme}`);
      set({ theme });
    } catch (error) {
      logger.error('Failed to set theme', error);
    }
  },

  toggleTheme: () => {
    const current = get().theme;
    const next: Theme = current === 'light' ? 'dark' : 'light';
    get().setTheme(next);
  },

  getResolvedTheme: () => {
    const theme = get().theme;
    return theme === 'system' ? getSystemTheme() : theme;
  },
}));

// Watch system theme changes
if (typeof window !== 'undefined') {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', () => {
    const store = useThemeStore.getState();
    if (store.theme === 'system') {
      const resolvedTheme = getSystemTheme();
      applyTheme(resolvedTheme);
    }
  });
}
