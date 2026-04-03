/**
 * Error Handler
 * Centralized error handling and error monitoring
 */
import { ApiError } from '@/types/api.types';
import { logger } from './logger.service';
import { apiClient } from './api.client';
class ErrorHandler {
    async handleError(error, context) {
        let message = 'An unexpected error occurred';
        let stack;
        let severity = 'medium';
        if (error instanceof ApiError) {
            message = error.message;
            severity = error.status ? (error.status >= 500 ? 'high' : 'medium') : 'medium';
        }
        else if (error instanceof Error) {
            message = error.message;
            stack = error.stack;
        }
        else if (typeof error === 'string') {
            message = error;
        }
        const errorReport = {
            message,
            stack,
            timestamp: new Date().toISOString(),
            url: window.location.href,
            userAgent: navigator.userAgent,
            severity,
        };
        logger.error(context ? `${context}: ${message}` : message, { ...errorReport, error }, stack);
        // Send critical errors to server
        if (severity === 'high') {
            try {
                await this.reportErrorToServer(errorReport);
            }
            catch (err) {
                logger.error('Failed to report error to server', err);
            }
        }
        return errorReport;
    }
    async reportErrorToServer(report) {
        try {
            await apiClient.post('/errors', report);
        }
        catch (err) {
            // Silently fail - don't create infinite error loop
            console.error('Failed to report error to server:', err);
        }
    }
}
export const errorHandler = new ErrorHandler();
