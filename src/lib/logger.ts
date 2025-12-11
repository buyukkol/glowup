export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const logLevelOrder: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};

let currentLogLevel: LogLevel = 'info';

export const setLogLevel = (level: LogLevel) => {
  currentLogLevel = level;
};

const formatMessage = (level: LogLevel, message: string, data?: unknown): string => {
  const timestamp = new Date().toISOString();
  const levelUpper = level.toUpperCase();
  const dataStr = data ? ` ${JSON.stringify(data)}` : '';
  return `[${timestamp}] [${levelUpper}] ${message}${dataStr}`;
};

export const logger = {
  debug: (message: string, data?: unknown) => {
    if (logLevelOrder['debug'] >= logLevelOrder[currentLogLevel]) {
      console.debug(formatMessage('debug', message, data));
    }
  },
  info: (message: string, data?: unknown) => {
    if (logLevelOrder['info'] >= logLevelOrder[currentLogLevel]) {
      console.info(formatMessage('info', message, data));
    }
  },
  warn: (message: string, data?: unknown) => {
    if (logLevelOrder['warn'] >= logLevelOrder[currentLogLevel]) {
      console.warn(formatMessage('warn', message, data));
    }
  },
  error: (message: string, data?: unknown) => {
    if (logLevelOrder['error'] >= logLevelOrder[currentLogLevel]) {
      console.error(formatMessage('error', message, data));
    }
  }
};
