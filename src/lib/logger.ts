type LogLevel = 'info' | 'warn' | 'error' | 'debug';

const isDev = process.env.NODE_ENV === 'development';

function formatMessage(level: LogLevel, message: string, data?: unknown): string {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}] ${message}${data !== undefined ? ` | ${JSON.stringify(data)}` : ''}`;
}

export const logger = {
  info: (message: string, data?: unknown) => {
    if (isDev) process.stdout.write(formatMessage('info', message, data) + '\n');
  },
  warn: (message: string, data?: unknown) => {
    process.stderr.write(formatMessage('warn', message, data) + '\n');
  },
  error: (message: string, data?: unknown) => {
    process.stderr.write(formatMessage('error', message, data) + '\n');
  },
  debug: (message: string, data?: unknown) => {
    if (isDev) process.stdout.write(formatMessage('debug', message, data) + '\n');
  },
};
