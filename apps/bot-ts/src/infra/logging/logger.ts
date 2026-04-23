// /apps/bot-ts/src/infra/logging/logger.ts

export type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogContext {
    [key: string]: unknown;
}

export interface Logger {
    debug(message: string, context?: LogContext): void;
    info(message: string, context?: LogContext): void;
    warn(message: string, context?: LogContext): void;
    error(message: string, context?: LogContext): void;
}

function emit(level: LogLevel, message: string, context?: LogContext): void {
    const entry = {
        ts: new Date().toISOString(),
        level,
        message,
        ...(context ? { context } : {}),
    };

    const line = JSON.stringify(entry);

    switch (level) {
        case "error":
            console.error(line);
            return;
        case "warn":
            console.warn(line);
            return;
        default:
            console.log(line);
    }
}

export function createLogger(): Logger {
    return {
        debug(message, context) {
            emit("debug", message, context);
        },
        info(message, context) {
            emit("info", message, context);
        },
        warn(message, context) {
            emit("warn", message, context);
        },
        error(message, context) {
            emit("error", message, context);
        },
    };
}
