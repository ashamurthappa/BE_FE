/**
 * Cache Service Tests
 */
import { cacheService } from '@/services/cache.service';
describe('Cache Service', () => {
    beforeEach(() => {
        cacheService.clear();
    });
    it('sets and gets cache value', () => {
        const key = 'test-key';
        const value = { id: 1, name: 'Test' };
        cacheService.set(key, value);
        const cached = cacheService.get(key);
        expect(cached).toEqual(value);
    });
    it('returns null for missing key', () => {
        expect(cacheService.get('non-existent')).toBeNull();
    });
    it('checks if key exists', () => {
        const key = 'test-key';
        cacheService.set(key, { data: 'test' });
        expect(cacheService.has(key)).toBe(true);
        expect(cacheService.has('non-existent')).toBe(false);
    });
    it('removes cache entry', () => {
        const key = 'test-key';
        cacheService.set(key, { data: 'test' });
        cacheService.remove(key);
        expect(cacheService.has(key)).toBe(false);
    });
    it('clears all cache', () => {
        cacheService.set('key1', { data: 'test1' });
        cacheService.set('key2', { data: 'test2' });
        cacheService.clear();
        expect(cacheService.has('key1')).toBe(false);
        expect(cacheService.has('key2')).toBe(false);
    });
    it('returns cache stats', () => {
        cacheService.set('key1', { data: 'test1' });
        cacheService.set('key2', { data: 'test2' });
        const stats = cacheService.getStats();
        expect(stats.size).toBe(2);
        expect(stats.entries).toHaveLength(2);
    });
});
