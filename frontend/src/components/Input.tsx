/**
 * Accessible Input Component
 */

import React, { InputHTMLAttributes } from 'react';
import { validationRules, validationMessages } from '@/config/validation.config';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  validation?: keyof typeof validationRules;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
}

export const Input: React.FC<InputProps> = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      icon,
      validation,
      containerClassName = '',
      labelClassName = '',
      inputClassName = '',
      errorClassName = '',
      id,
      ...props
    },
    ref
  ) => {
    const generateId = () => id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const inputId = generateId();
    const [validationError, setValidationError] = React.useState<string>('');

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      if (validation && validationRules[validation]) {
        const isValid = validationRules[validation].test(e.currentTarget.value);
        setValidationError(
          !isValid && e.currentTarget.value
            ? (validationMessages[validation] as string)
            : ''
        );
      }

      props.onBlur?.(e);
    };

    const displayError = error || validationError;

    return (
      <div className={`flex flex-col ${containerClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className={`mb-2 block text-sm font-medium text-gray-900 dark:text-white ${labelClassName}`}
          >
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {icon && <div className="absolute left-3 top-3 text-gray-500">{icon}</div>}
          <input
            ref={ref}
            id={inputId}
            aria-label={label}
            aria-describedby={hint ? `${inputId}-hint` : undefined}
            aria-invalid={!!displayError}
            aria-errormessage={displayError ? `${inputId}-error` : undefined}
            className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 dark:text-white transition-colors ${
              icon ? 'pl-10' : ''
            } ${
              displayError
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
            } focus:outline-none focus:ring-2 focus:border-transparent ${inputClassName}`}
            onBlur={handleBlur}
            {...props}
          />
        </div>

        {hint && (
          <p id={`${inputId}-hint`} className="mt-1 text-xs text-gray-600 dark:text-gray-400">
            {hint}
          </p>
        )}

        {displayError && (
          <p
            id={`${inputId}-error`}
            className={`mt-1 text-xs text-red-500 ${errorClassName}`}
            role="alert"
          >
            {displayError}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
