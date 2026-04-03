/**
 * usePagination - Pagination state management hook
 */

import { useState, useCallback } from 'react';

interface UsePaginationState {
  currentPage: number;
  pageSize: number;
  total: number;
}

export const usePagination = (initialPageSize: number = 10, initialTotal: number = 0) => {
  const [state, setState] = useState<UsePaginationState>({
    currentPage: 1,
    pageSize: initialPageSize,
    total: initialTotal,
  });

  const goToPage = useCallback((page: number) => {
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

  const setPageSize = useCallback((size: number) => {
    setState((prev) => ({
      ...prev,
      pageSize: size,
      currentPage: 1, // Reset to first page
    }));
  }, []);

  const setTotal = useCallback((total: number) => {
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
