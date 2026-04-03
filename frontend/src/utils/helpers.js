/**
 * Utility helpers
 */
export const classNames = (...classes) => {
    return classes.filter(Boolean).join(' ');
};
export const formatDate = (date) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};
export const formatCurrency = (value, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    }).format(value);
};
export const truncateText = (text, length) => {
    return text.length > length ? `${text.substring(0, length)}...` : text;
};
export const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};
export const getErrorMessage = (error) => {
    if (error instanceof Error) {
        return error.message;
    }
    if (typeof error === 'string') {
        return error;
    }
    return 'An unexpected error occurred';
};
export const sleep = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};
