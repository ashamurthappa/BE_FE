/**
 * API Client Service
 * Handles all HTTP requests with caching, error handling, and logging
 */

import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { config } from '@/config/environment';
import { ApiError, RequestConfig } from '@/types/api.types';
import { cacheService } from './cache.service';
import { logger } from './logger.service';

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: config.api.baseUrl,
      timeout: config.api.timeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add response interceptor for error handling
    this.instance.interceptors.response.use(
      (response) => response,
      (error) => this.handleError(error)
    );
  }

  private generateCacheKey(method: string, url: string, params?: Record<string, unknown>): string {
    const paramString = params ? JSON.stringify(params) : '';
    return `${method}:${url}:${paramString}`;
  }

  private handleError(error: unknown): never {
    if (axios.isAxiosError(error)) {
      const apiError = new ApiError(
        error.response?.data?.message || error.message || 'An error occurred',
        error.response?.status,
        error.response?.statusText,
        error.response?.data
      );

      logger.error('API Error', {
        status: apiError.status,
        message: apiError.message,
        url: error.config?.url,
      });

      throw apiError;
    }

    logger.error('Unexpected error', error);
    throw error;
  }

  async get<T>(url: string, config?: RequestConfig): Promise<T> {
    const cacheKey = this.generateCacheKey('GET', url, config?.params);

    // Check cache first
    if (config?.cache !== false) {
      const cachedData = cacheService.get<T>(cacheKey);
      if (cachedData) {
        return cachedData;
      }
    }

    const response = await this.instance.get<AxiosResponse<T>>(url, {
      headers: config?.headers,
      params: config?.params,
    });

    const data = response.data as T;

    // Cache the response
    if (config?.cache !== false) {
      cacheService.set(cacheKey, data, config?.cacheDuration);
    }

    logger.info(`GET ${url}`, { status: response.status });
    return data;
  }

  async post<T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    const response = await this.instance.post<T>(url, data, {
      headers: config?.headers,
      params: config?.params,
    });

    logger.info(`POST ${url}`, { status: response.status });
    return response.data;
  }

  async put<T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    // Invalidate cache for this resource
    const cacheKey = this.generateCacheKey('GET', url);
    cacheService.remove(cacheKey);

    const response = await this.instance.put<T>(url, data, {
      headers: config?.headers,
      params: config?.params,
    });

    logger.info(`PUT ${url}`, { status: response.status });
    return response.data;
  }

  async patch<T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    // Invalidate cache for this resource
    const cacheKey = this.generateCacheKey('GET', url);
    cacheService.remove(cacheKey);

    const response = await this.instance.patch<T>(url, data, {
      headers: config?.headers,
      params: config?.params,
    });

    logger.info(`PATCH ${url}`, { status: response.status });
    return response.data;
  }

  async delete<T>(url: string, config?: RequestConfig): Promise<T> {
    // Invalidate cache for this resource
    const cacheKey = this.generateCacheKey('GET', url);
    cacheService.remove(cacheKey);

    const response = await this.instance.delete<T>(url, {
      headers: config?.headers,
      params: config?.params,
    });

    logger.info(`DELETE ${url}`, { status: response.status });
    return response.data;
  }

  setAuthToken(token: string) {
    this.instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  removeAuthToken() {
    delete this.instance.defaults.headers.common['Authorization'];
  }

  clearCache() {
    cacheService.clear();
  }
}

export const apiClient = new ApiClient();
