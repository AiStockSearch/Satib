import { ConsoleLogger } from './ConsoleLogger';
import type { LoggerFields } from './Logger';
import { getGlobalAppLogger } from './appLoggerRuntime';

type UiLogLevel = 'debug' | 'info' | 'warn' | 'error';

const uiLogger = new ConsoleLogger({
  debugEnabled: true,
  prefix: '[ui]',
});

function isDevEnabled(): boolean {
  // eslint-disable-next-line no-undef
  return typeof __DEV__ !== 'undefined' ? Boolean(__DEV__) : true;
}

export function uiLog(level: UiLogLevel, event: string, fields?: LoggerFields): void {
  const appLogger = getGlobalAppLogger();
  if (!isDevEnabled() && !appLogger) return;

  if (appLogger) {
    switch (level) {
      case 'debug':
        appLogger.debug(event, fields);
        return;
      case 'info':
        appLogger.info(event, fields);
        return;
      case 'warn':
        appLogger.warn(event, fields);
        return;
      case 'error':
        appLogger.error(event, fields);
        return;
      default:
        appLogger.info(event, fields);
    }
  }

  switch (level) {
    case 'debug':
      uiLogger.debug(event, fields);
      return;
    case 'info':
      uiLogger.info(event, fields);
      return;
    case 'warn':
      uiLogger.warn(event, fields);
      return;
    case 'error':
      uiLogger.error(event, fields);
      return;
    default:
      uiLogger.info(event, fields);
  }
}

export function uiLogInfo(event: string, fields?: LoggerFields): void {
  uiLog('info', event, fields);
}

export function uiLogWarn(event: string, fields?: LoggerFields): void {
  uiLog('warn', event, fields);
}

export function uiLogError(event: string, fields?: LoggerFields): void {
  uiLog('error', event, fields);
}

