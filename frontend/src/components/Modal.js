import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Modal Component
 * Accessible modal with backdrop
 */
import { useEffect, useRef } from 'react';
import { Button } from './Button';
const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
};
export const Modal = ({ isOpen, onClose, title, children, footer, primaryAction, secondaryAction, size = 'md', }) => {
    const modalRef = useRef(null);
    useEffect(() => {
        if (!isOpen)
            return;
        // Focus modal on open
        modalRef.current?.focus();
        // Handle escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);
    if (!isOpen)
        return null;
    return (_jsxs("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: [_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 transition-opacity", onClick: onClose, "aria-hidden": "true" }), _jsx("div", { className: "flex min-h-screen items-center justify-center p-4", children: _jsxs("div", { ref: modalRef, role: "dialog", "aria-modal": "true", "aria-labelledby": "modal-title", className: `relative w-full ${sizeClasses[size]} bg-white dark:bg-gray-800 rounded-lg shadow-xl`, tabIndex: -1, children: [_jsxs("div", { className: "flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700", children: [_jsx("h2", { id: "modal-title", className: "text-lg font-semibold text-gray-900 dark:text-white", children: title }), _jsx("button", { onClick: onClose, className: "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded", "aria-label": "Close modal", children: "\u2715" })] }), _jsx("div", { className: "p-6", children: children }), (primaryAction || secondaryAction || footer) && (_jsx("div", { className: "flex gap-3 justify-end p-6 border-t border-gray-200 dark:border-gray-700", children: footer || (_jsxs(_Fragment, { children: [secondaryAction && (_jsx(Button, { variant: "secondary", onClick: secondaryAction.onClick, children: secondaryAction.label })), primaryAction && (_jsx(Button, { variant: "primary", onClick: primaryAction.onClick, isLoading: primaryAction.isLoading, children: primaryAction.label }))] })) }))] }) })] }));
};
