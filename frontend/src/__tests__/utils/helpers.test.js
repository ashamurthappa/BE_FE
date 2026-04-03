/**
 * Helper Functions Tests
 */
import { classNames, formatDate, truncateText, isValidEmail, getErrorMessage, } from '@/utils/helpers';
describe('Helper Functions', () => {
    describe('classNames', () => {
        it('joins classes correctly', () => {
            expect(classNames('p-4', 'text-lg', 'font-bold')).toBe('p-4 text-lg font-bold');
        });
        it('filters out falsy values', () => {
            expect(classNames('p-4', false, 'text-lg', undefined, null, '')).toBe('p-4 text-lg');
        });
    });
    describe('formatDate', () => {
        it('formats date correctly', () => {
            const date = new Date('2024-01-15');
            const formatted = formatDate(date);
            expect(formatted).toMatch(/Jan 15, 2024/);
        });
        it('handles string dates', () => {
            const formatted = formatDate('2024-01-15');
            expect(formatted).toMatch(/Jan 15, 2024/);
        });
    });
    describe('truncateText', () => {
        it('truncates long text', () => {
            const text = 'This is a very long text';
            expect(truncateText(text, 10)).toBe('This is a ...');
        });
        it('returns original text if shorter than length', () => {
            const text = 'Short';
            expect(truncateText(text, 10)).toBe('Short');
        });
    });
    describe('isValidEmail', () => {
        it('validates correct emails', () => {
            expect(isValidEmail('test@example.com')).toBe(true);
            expect(isValidEmail('user+tag@domain.co.uk')).toBe(true);
        });
        it('rejects invalid emails', () => {
            expect(isValidEmail('invalid.email')).toBe(false);
            expect(isValidEmail('test@')).toBe(false);
        });
    });
    describe('getErrorMessage', () => {
        it('extracts message from Error', () => {
            const error = new Error('Test error');
            expect(getErrorMessage(error)).toBe('Test error');
        });
        it('returns string as-is', () => {
            expect(getErrorMessage('String error')).toBe('String error');
        });
        it('returns default message for unknown error', () => {
            expect(getErrorMessage({ unknown: 'error' })).toBe('An unexpected error occurred');
        });
    });
});
