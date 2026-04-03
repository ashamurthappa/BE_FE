import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ShimmerLoader = ({ count = 3, height = 20, width = '100%', borderRadius = 4, className = '', }) => {
    return (_jsxs("div", { className: `space-y-4 ${className}`, children: [Array.from({ length: count }).map((_, idx) => (_jsx("div", { className: "animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-200% animate-shimmer", style: {
                    height: `${height}px`,
                    width: width,
                    borderRadius: `${borderRadius}px`,
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite',
                } }, idx))), _jsx("style", { children: `
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      ` })] }));
};
export const ShimmerTable = ({ rows = 5, columns = 4 }) => {
    return (_jsx("div", { className: "w-full space-y-4", children: Array.from({ length: rows }).map((_, rowIdx) => (_jsx("div", { className: "flex gap-4", children: Array.from({ length: columns }).map((_, colIdx) => (_jsx("div", { className: "animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 flex-1 h-12", style: {
                    borderRadius: '4px',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite',
                } }, colIdx))) }, rowIdx))) }));
};
export const ShimmerCard = () => {
    return (_jsxs("div", { className: "animate-pulse bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4", children: [_jsx("div", { className: "bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 h-4 w-3/4", style: {
                    borderRadius: '4px',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite',
                } }), _jsx("div", { className: "bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 h-3 w-full", style: {
                    borderRadius: '4px',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite',
                } }), _jsx("div", { className: "bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 h-3 w-5/6", style: {
                    borderRadius: '4px',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 2s infinite',
                } })] }));
};
