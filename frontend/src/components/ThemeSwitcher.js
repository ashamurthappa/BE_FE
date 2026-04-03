import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useThemeStore } from '@/store/theme.store';
export const ThemeSwitcher = () => {
    const { theme, setTheme, getResolvedTheme } = useThemeStore();
    const resolvedTheme = getResolvedTheme();
    return (_jsxs("div", { className: "flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 p-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur", children: [_jsx("button", { onClick: () => setTheme('light'), className: `px-3 py-2 rounded-lg transition-colors ${theme === 'light'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'}`, "aria-label": "Switch to light theme", "aria-pressed": theme === 'light', children: "\u2600\uFE0F" }), _jsx("button", { onClick: () => setTheme('dark'), className: `px-3 py-2 rounded-lg transition-colors ${theme === 'dark'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'}`, "aria-label": "Switch to dark theme", "aria-pressed": theme === 'dark', children: "\uD83C\uDF19" }), _jsx("button", { onClick: () => setTheme('system'), className: `px-3 py-2 rounded-lg transition-colors ${theme === 'system'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'}`, "aria-label": "Use system theme", "aria-pressed": theme === 'system', children: "\uD83D\uDDA5\uFE0F" }), _jsx("span", { className: "text-xs font-medium text-gray-500 dark:text-gray-400 ml-1 pr-2", children: resolvedTheme === 'dark' ? 'Dark' : 'Light' })] }));
};
