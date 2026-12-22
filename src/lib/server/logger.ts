import 'server-only';

type LogLevel = 'info' | 'warn' | 'error';

// Primitive values only, so callers cannot log whole request bodies or records by accident.
// Never pass secrets, session tokens, CV contents, or applicant request data.
export type LogContext = Record<
  string,
  string | number | boolean | null | undefined
>;

function writeLog(level: LogLevel, event: string, context: LogContext): void {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    event,
    ...context,
  });
  if (level === 'error') {
    console.error(entry);
    return;
  }
  if (level === 'warn') {
    console.warn(entry);
    return;
  }
  console.info(entry);
}

export const logger = {
  info: (event: string, context: LogContext = {}) =>
    writeLog('info', event, context),
  warn: (event: string, context: LogContext = {}) =>
    writeLog('warn', event, context),
  error: (event: string, context: LogContext = {}) =>
    writeLog('error', event, context),
};
