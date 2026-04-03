/**
 * useApi Hook Tests
 */
import { renderHook, waitFor } from '@testing-library/react';
import { useApi } from '@/hooks/useApi';
describe('useApi Hook', () => {
    it('handles successful API call', async () => {
        const mockData = { id: 1, name: 'Test' };
        const apiCall = jest.fn().mockResolvedValue(mockData);
        const { result } = renderHook(() => useApi(apiCall));
        expect(result.current.loading).toBe(true);
        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });
        expect(result.current.data).toEqual(mockData);
        expect(result.current.error).toBeNull();
    });
    it('handles API call error', async () => {
        const error = new Error('API Error');
        const apiCall = jest.fn().mockRejectedValue(error);
        const { result } = renderHook(() => useApi(apiCall));
        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });
        expect(result.current.data).toBeNull();
        expect(result.current.error).toBeTruthy();
    });
    it('refetches data', async () => {
        const mockData = { id: 1, name: 'Test' };
        const apiCall = jest.fn().mockResolvedValue(mockData);
        const { result } = renderHook(() => useApi(apiCall, { immediate: false }));
        expect(apiCall).not.toHaveBeenCalled();
        await result.current.refetch();
        await waitFor(() => {
            expect(apiCall).toHaveBeenCalled();
        });
    });
});
