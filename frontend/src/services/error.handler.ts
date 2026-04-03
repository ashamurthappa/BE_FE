/**
 * Error Handler
 * Centralized error handling and error monitoring
 */

import { ApiError } from '@/types/api.types';
import { logger } from './logger.service';
import { apiClient } from './api.client';

export interface ErrorReport {
  message: string;
  stack?: string;
  timestamp: string;
  url: string;
  userAgent: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

class ErrorHandler {
  async handleError(error: unknown, context?: string): Promise<ErrorReport> {
    let message = 'An unexpected error occurred';
    let stack: string | undefined;
    let severity: 'low' | 'medium' | 'high' | 'critical' = 'medium';

    if (error instanceof ApiError) {
      message = error.message;
      severity = error.status ? (error.status >= 500 ? 'high' : 'medium') : 'medium';
    } else if (error instanceof Error) {
      message = error.message;
      stack = error.stack;
    } else if (typeof error === 'string') {
      message = error;
    }

    const errorReport: ErrorReport = {
      message,
      stack,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      severity,
    };

    logger.error(
      context ? `${context}: ${message}` : message,
      { ...errorReport, error },
      stack
    );

    // Send critical errors to server
    if (severity === 'high') {
      try {
        await this.reportErrorToServer(errorReport);
      } catch (err) {
        logger.error('Failed to report error to server', err);
      }
    }

    return errorReport;
  }

  private async reportErrorToServer(report: ErrorReport): Promise<void> {
    try {
      await apiClient.post('/errors', report);
    } catch (err) {
      // Silently fail - don't create infinite error loop
      console.error('Failed to report error to server:', err);
    }
  }
}

export const errorHandler = new ErrorHandler();
