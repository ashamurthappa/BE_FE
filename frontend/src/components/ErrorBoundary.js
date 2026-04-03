import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Global Error Boundary
 * Catches React errors and displays fallback UI
 */
import React from 'react';
import { errorHandler } from '@/services/error.handler';
export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        errorHandler.handleError(error, `React Error: ${errorInfo.componentStack}`);
    }
    render() {
        if (this.state.hasError) {
            return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4", children: _jsxs("div", { className: "max-w-md w-full space-y-8", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: "Oops! Something went wrong" }), _jsx("p", { className: "mt-2 text-gray-600 dark:text-gray-400", children: this.state.error?.message || 'An unexpected error occurred' })] }), _jsx("button", { onClick: () => window.location.href = '/', className: "w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700", children: "Go Home" })] }) }));
        }
        return this.props.children;
    }
}
