/**
 * Logger Service
 * Centralized logging with database persistence
 */
export var LogLevel;
(function (LogLevel) {
    LogLevel["DEBUG"] = "DEBUG";
    LogLevel["INFO"] = "INFO";
    LogLevel["WARN"] = "WARN";
    LogLevel["ERROR"] = "ERROR";
})(LogLevel || (LogLevel = {}));
class LoggerService {
    constructor() {
        Object.defineProperty(this, "logs", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: []
        });
        Object.defineProperty(this, "maxLogs", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: 1000
        });
    }
    log(level, message, data) {
        const entry = {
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
    debug(message, data) {
        this.log(LogLevel.DEBUG, message, data);
    }
    info(message, data) {
        this.log(LogLevel.INFO, message, data);
    }
    warn(message, data) {
        this.log(LogLevel.WARN, message, data);
    }
    error(message, data, stack) {
        const payload = data && typeof data === 'object'
            ? { ...data, stack }
            : { data, stack };
        this.log(LogLevel.ERROR, message, payload);
    }
    getLogs() {
        return this.logs;
    }
    clearLogs() {
        this.logs = [];
    }
    async sendLogsToServer(apiUrl) {
        try {
            const response = await fetch(`${apiUrl}/logs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ logs: this.logs }),
            });
            if (response.ok) {
                this.clearLogs();
            }
        }
        catch (err) {
            console.error('Failed to send logs to server:', err);
        }
    }
    getLevelColor(level) {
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
