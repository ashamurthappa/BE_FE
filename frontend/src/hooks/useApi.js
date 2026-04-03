/**
 * useApi - Custom hook for API calls with loading, error, and data states
 */
import { useState, useCallback, useEffect } from 'react';
import { ApiError } from '@/types/api.types';
import { errorHandler } from '@/services/error.handler';
export const useApi = (apiCall, options = {}) => {
    const [state, setState] = useState({
        data: null,
        loading: false,
        error: null,
    });
    const fetch = useCallback(async () => {
        setState({ data: null, loading: true, error: null });
        try {
            const result = await apiCall();
            setState({ data: result, loading: false, error: null });
        }
        catch (err) {
            const error = err instanceof ApiError ? err : new ApiError(String(err));
            setState({ data: null, loading: false, error });
            await errorHandler.handleError(err, 'API Call Failed');
        }
    }, [apiCall]);
    useEffect(() => {
        if (options.immediate !== false) {
            fetch();
        }
    }, [fetch, options.immediate]);
    return { ...state, refetch: fetch };
};
