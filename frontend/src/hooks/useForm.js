/**
 * useForm - Form state management hook
 */
import { useState, useCallback } from 'react';
export const useForm = (initialValues, onSubmit) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const setFieldValue = useCallback((field, value) => {
        setValues((prev) => ({
            ...prev,
            [field]: value,
        }));
    }, []);
    const setFieldError = useCallback((field, error) => {
        setErrors((prev) => ({
            ...prev,
            [field]: error,
        }));
    }, []);
    const setFieldTouched = useCallback((field, isTouched) => {
        setTouched((prev) => ({
            ...prev,
            [field]: isTouched,
        }));
    }, []);
    const resetForm = useCallback(() => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
    }, [initialValues]);
    const handleSetValues = useCallback((newValues) => {
        setValues((prev) => ({
            ...prev,
            ...newValues,
        }));
    }, []);
    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        if (onSubmit) {
            await onSubmit(values);
        }
    }, [values, onSubmit]);
    return {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldError,
        setFieldTouched,
        resetForm,
        setValues: handleSetValues,
        handleSubmit,
    };
};
