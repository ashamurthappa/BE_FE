import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
/**
 * Theme Provider Component
 * Initializes and provides theme context
 */
import { useEffect } from 'react';
import { useThemeStore } from '@/store/theme.store';
export const ThemeProvider = ({ children }) => {
    const { theme, getResolvedTheme } = useThemeStore();
    useEffect(() => {
        // Initialize theme on mount
        const resolvedTheme = getResolvedTheme();
        const isDark = resolvedTheme === 'dark';
        if (isDark) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
        document.documentElement.setAttribute('data-theme', resolvedTheme);
    }, [theme, getResolvedTheme]);
    return _jsx(_Fragment, { children: children });
};
