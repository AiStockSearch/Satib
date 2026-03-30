import { ConsoleLogger } from './ConsoleLogger';
import type { LoggerFields } from './Logger';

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
  if (!isDevEnabled()) return;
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

