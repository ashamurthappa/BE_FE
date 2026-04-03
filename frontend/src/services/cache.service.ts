/**
 * Cache Service
 * In-memory caching with TTL support
 */

import { CacheEntry } from '@/types/api.types';
import { logger } from './logger.service';

class CacheService {
  private cache: Map<string, CacheEntry<unknown>> = new Map();

  set<T>(key: string, value: T, durationMinutes?: number): void {
    const cacheDuration = durationMinutes ?? 30;
    const expiresAt = Date.now() + cacheDuration * 60 * 1000;

    this.cache.set(key, {
      data: value,
      timestamp: expiresAt,
    });

    logger.debug(`Cache SET: ${key}`, { expiresAt: new Date(expiresAt) });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key) as CacheEntry<T> | undefined;

    if (!entry) {
      logger.debug(`Cache MISS: ${key}`);
      return null;
    }

    if (Date.now() > entry.timestamp) {
      this.cache.delete(key);
      logger.debug(`Cache EXPIRED: ${key}`);
      return null;
    }

    logger.debug(`Cache HIT: ${key}`);
    return entry.data;
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;

    if (Date.now() > entry.timestamp) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  remove(key: string): void {
    this.cache.delete(key);
    logger.debug(`Cache REMOVED: ${key}`);
  }

  clear(): void {
    this.cache.clear();
    logger.debug('Cache CLEARED');
  }

  getStats() {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.entries()).map(([key, entry]) => ({
        key,
        expiresAt: new Date(entry.timestamp),
        expired: Date.now() > entry.timestamp,
      })),
    };
  }
}

export const cacheService = new CacheService();
