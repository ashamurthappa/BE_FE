/**
 * Common Type Definitions
 */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export class ApiError extends Error {
  status?: number;
  statusText?: string;
  data?: unknown;

  constructor(
    message: string,
    status?: number,
    statusText?: string,
    data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.statusText = statusText;
    this.data = data;
  }
}

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, unknown>;
  cache?: boolean;
  cacheDuration?: number;
}
