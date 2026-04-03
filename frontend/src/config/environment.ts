/**
 * Environment Configuration
 * Load and validate environment variables
 */

interface Config {
  api: {
    baseUrl: string;
    timeout: number;
  };
  app: {
    env: 'development' | 'staging' | 'production';
    logLevel: 'debug' | 'info' | 'warn' | 'error';
  };
  cache: {
    enabled: boolean;
    duration: number; // in minutes
  };
}

const getConfig = (): Config => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';
  const appEnv = (import.meta.env.VITE_APP_ENV ?? 'development') as Config['app']['env'];
  const logLevel = (import.meta.env.VITE_LOG_LEVEL ?? 'debug') as Config['app']['logLevel'];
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
