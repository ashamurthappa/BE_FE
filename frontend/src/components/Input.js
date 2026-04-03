import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Accessible Input Component
 */
import React from 'react';
import { validationRules, validationMessages } from '@/config/validation.config';
export const Input = React.forwardRef(({ label, error, hint, icon, validation, containerClassName = '', labelClassName = '', inputClassName = '', errorClassName = '', id, ...props }, ref) => {
    const generateId = () => id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const inputId = generateId();
    const [validationError, setValidationError] = React.useState('');
    const handleBlur = (e) => {
        if (validation && validationRules[validation]) {
            const isValid = validationRules[validation].test(e.currentTarget.value);
            setValidationError(!isValid && e.currentTarget.value
                ? validationMessages[validation]
                : '');
        }
        props.onBlur?.(e);
    };
    const displayError = error || validationError;
    return (_jsxs("div", { className: `flex flex-col ${containerClassName}`, children: [label && (_jsxs("label", { htmlFor: inputId, className: `mb-2 block text-sm font-medium text-gray-900 dark:text-white ${labelClassName}`, children: [label, props.required && _jsx("span", { className: "text-red-500 ml-1", children: "*" })] })), _jsxs("div", { className: "relative", children: [icon && _jsx("div", { className: "absolute left-3 top-3 text-gray-500", children: icon }), _jsx("input", { ref: ref, id: inputId, "aria-label": label, "aria-describedby": hint ? `${inputId}-hint` : undefined, "aria-invalid": !!displayError, "aria-errormessage": displayError ? `${inputId}-error` : undefined, className: `w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 dark:text-white transition-colors ${icon ? 'pl-10' : ''} ${displayError
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'} focus:outline-none focus:ring-2 focus:border-transparent ${inputClassName}`, onBlur: handleBlur, ...props })] }), hint && (_jsx("p", { id: `${inputId}-hint`, className: "mt-1 text-xs text-gray-600 dark:text-gray-400", children: hint })), displayError && (_jsx("p", { id: `${inputId}-error`, className: `mt-1 text-xs text-red-500 ${errorClassName}`, role: "alert", children: displayError }))] }));
});
Input.displayName = 'Input';
