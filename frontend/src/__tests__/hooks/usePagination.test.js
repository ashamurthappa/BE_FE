/**
 * usePagination Hook Tests
 */
import { renderHook, act } from '@testing-library/react';
import { usePagination } from '@/hooks/usePagination';
describe('usePagination Hook', () => {
    it('initializes with correct default values', () => {
        const { result } = renderHook(() => usePagination(10, 100));
        expect(result.current.currentPage).toBe(1);
        expect(result.current.pageSize).toBe(10);
        expect(result.current.total).toBe(100);
        expect(result.current.totalPages).toBe(10);
    });
    it('goes to next page', () => {
        const { result } = renderHook(() => usePagination(10, 100));
        act(() => {
            result.current.nextPage();
        });
        expect(result.current.currentPage).toBe(2);
    });
    it('goes to previous page', () => {
        const { result } = renderHook(() => usePagination(10, 100));
        act(() => {
            result.current.nextPage();
            result.current.nextPage();
            result.current.prevPage();
        });
        expect(result.current.currentPage).toBe(2);
    });
    it('goes to specific page', () => {
        const { result } = renderHook(() => usePagination(10, 100));
        act(() => {
            result.current.goToPage(5);
        });
        expect(result.current.currentPage).toBe(5);
    });
    it('changes page size', () => {
        const { result } = renderHook(() => usePagination(10, 100));
        act(() => {
            result.current.setPageSize(20);
        });
        expect(result.current.pageSize).toBe(20);
        expect(result.current.currentPage).toBe(1);
        expect(result.current.totalPages).toBe(5);
    });
    it('calculates offset correctly', () => {
        const { result } = renderHook(() => usePagination(10, 100));
        act(() => {
            result.current.goToPage(3);
        });
        expect(result.current.offset).toBe(20);
    });
});
