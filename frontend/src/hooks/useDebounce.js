/**
 * useDebounce - Debounce values or callbacks
 */
import { useEffect, useState, useRef } from 'react';
import debounce from 'lodash.debounce';
export const useDebounce = (value, ms) => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, ms);
        return () => clearTimeout(handler);
    }, [value, ms]);
    return debouncedValue;
};
export const useDebouncedCallback = (callback, ms) => {
    const debouncedRef = useRef(debounce(callback, ms));
    useEffect(() => {
        debouncedRef.current = debounce(callback, ms);
    }, [callback, ms]);
    return debouncedRef.current;
};
