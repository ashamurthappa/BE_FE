/**
 * Environment Configuration
 * Load and validate environment variables
 */
const getConfig = () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';
    const appEnv = (import.meta.env.VITE_APP_ENV ?? 'development');
    const logLevel = (import.meta.env.VITE_LOG_LEVEL ?? 'debug');
    const enableCache = import.meta.env.VITE_ENABLE_CACHE === 'true';
    const cacheDuration = parseInt(import.meta.env.VITE_CACHE_DURATION_MINUTES ?? '30', 10);
    const apiTimeout = parseInt(import.meta.env.VITE_API_TIMEOUT_MS ?? '30000', 10);
    return {
        api: {
            baseUrl: apiBaseUrl,
            timeout: apiTimeout,
        },
        app: {
            env: appEnv,
            logLevel,
        },
        cache: {
            enabled: enableCache,
            duration: cacheDuration,
        },
    };
};
export const config = getConfig();
