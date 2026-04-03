/**
 * Logger Service
 * Centralized logging with database persistence
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: unknown;
  stack?: string;
}

class LoggerService {
  private logs: LogEntry[] = [];
  private maxLogs = 1000;

  private log(level: LogLevel, message: string, data?: unknown) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
    };

    this.logs.push(entry);

    // Keep only recent logs
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(this.logs.length - this.maxLogs);
    }

    // Log to console in development
    if (import.meta.env.DEV) {
      const style = `color: ${this.getLevelColor(level)}; font-weight: bold;`;
      console.log(`%c[${level}]`, style, `${message}`, data);
    }
  }

  debug(message: string, data?: unknown) {
    this.log(LogLevel.DEBUG, message, data);
  }

  info(message: string, data?: unknown) {
    this.log(LogLevel.INFO, message, data);
  }

  warn(message: string, data?: unknown) {
    this.log(LogLevel.WARN, message, data);
  }

  error(message: string, data?: unknown, stack?: string) {
    const payload =
      data && typeof data === 'object'
        ? { ...(data as Record<string, unknown>), stack }
        : { data, stack };

    this.log(LogLevel.ERROR, message, payload);
  }

  getLogs(): LogEntry[] {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }

  async sendLogsToServer(apiUrl: string) {
    try {
      const response = await fetch(`${apiUrl}/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logs: this.logs }),
      });
      if (response.ok) {
        this.clearLogs();
      }
    } catch (err) {
      console.error('Failed to send logs to server:', err);
    }
  }

  private getLevelColor(level: LogLevel): string {
    switch (level) {
      case LogLevel.DEBUG:
        return '#758DA1';
      case LogLevel.INFO:
        return '#2E7D32';
      case LogLevel.WARN:
        return '#F57C00';
      case LogLevel.ERROR:
        return '#D32F2F';
      default:
        return '#000';
    }
  }
}

export const logger = new LoggerService();
