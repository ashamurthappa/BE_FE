/**
 * usePagination - Pagination state management hook
 */
import { useState, useCallback } from 'react';
export const usePagination = (initialPageSize = 10, initialTotal = 0) => {
    const [state, setState] = useState({
        currentPage: 1,
        pageSize: initialPageSize,
        total: initialTotal,
    });
    const goToPage = useCallback((page) => {
        setState((prev) => ({
            ...prev,
            currentPage: Math.max(1, page),
        }));
    }, []);
    const nextPage = useCallback(() => {
        setState((prev) => ({
            ...prev,
            currentPage: Math.min(prev.currentPage + 1, Math.ceil(prev.total / prev.pageSize)),
        }));
    }, []);
    const prevPage = useCallback(() => {
        setState((prev) => ({
            ...prev,
            currentPage: Math.max(prev.currentPage - 1, 1),
        }));
    }, []);
    const setPageSize = useCallback((size) => {
        setState((prev) => ({
            ...prev,
            pageSize: size,
            currentPage: 1, // Reset to first page
        }));
    }, []);
    const setTotal = useCallback((total) => {
        setState((prev) => ({
            ...prev,
            total,
        }));
    }, []);
    const totalPages = Math.ceil(state.total / state.pageSize);
    return {
        ...state,
        totalPages,
        goToPage,
        nextPage,
        prevPage,
        setPageSize,
        setTotal,
        offset: (state.currentPage - 1) * state.pageSize,
    };
};
