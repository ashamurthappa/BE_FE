/**
 * Theme Switcher Component
 * UI component to switch between themes
 */

import React from 'react';
import { useThemeStore } from '@/store/theme.store';

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme, getResolvedTheme } = useThemeStore();
  const resolvedTheme = getResolvedTheme();

  return (
    <div className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 p-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
      <button
        onClick={() => setTheme('light')}
        className={`px-3 py-2 rounded-lg transition-colors ${
          theme === 'light'
            ? 'bg-blue-600 text-white shadow'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
        aria-label="Switch to light theme"
        aria-pressed={theme === 'light'}
      >
        ☀️
      </button>

      <button
        onClick={() => setTheme('dark')}
        className={`px-3 py-2 rounded-lg transition-colors ${
          theme === 'dark'
            ? 'bg-blue-600 text-white shadow'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
        aria-label="Switch to dark theme"
        aria-pressed={theme === 'dark'}
      >
        🌙
      </button>

      <button
        onClick={() => setTheme('system')}
        className={`px-3 py-2 rounded-lg transition-colors ${
          theme === 'system'
            ? 'bg-blue-600 text-white shadow'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
        aria-label="Use system theme"
        aria-pressed={theme === 'system'}
      >
        🖥️
      </button>

      <span className="text-xs font-medium text-gray-500 dark:text-gray-400 ml-1 pr-2">
        {resolvedTheme === 'dark' ? 'Dark' : 'Light'}
      </span>
    </div>
  );
};
