/**
 * useDebounce - Debounce values or callbacks
 */

import { useEffect, useState, useRef } from 'react';
import debounce from 'lodash.debounce';

export const useDebounce = <T,>(value: T, ms: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, ms);

    return () => clearTimeout(handler);
  }, [value, ms]);

  return debouncedValue;
};

export const useDebouncedCallback = <T extends (...args: never[]) => void>(
  callback: T,
  ms: number
): T => {
  const debouncedRef = useRef(debounce(callback, ms));

  useEffect(() => {
    debouncedRef.current = debounce(callback, ms);
  }, [callback, ms]);

  return debouncedRef.current as T;
};
