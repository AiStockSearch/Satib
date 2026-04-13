import { redactFields } from './Logger';
import { getGlobalAppLogger } from './appLoggerRuntime';

type Fields = Record<string, unknown>;

function maskPhone(phone: string): string {
  const p = phone.trim();
  if (p.length <= 4) return '****';
  const tail = p.slice(-2);
  return `***${tail}`;
}

export function authUiLog(event: string, fields?: Fields): void {
  const appLogger = getGlobalAppLogger();
  // UI логирование в console включаем только в dev; в AppLogger пишем всегда, если он инициализирован.

  const allowConsole = typeof __DEV__ !== 'undefined' ? Boolean(__DEV__) : true;
  if (!allowConsole && !appLogger) return;

  const safe = { ...(fields ?? {}) };

  if (typeof safe.phone === 'string') safe.phone = maskPhone(safe.phone);
  if (typeof safe.nextPhone === 'string') safe.nextPhone = maskPhone(safe.nextPhone);

  // Никогда не логируем реальные коды/пароли
  if (typeof safe.code === 'string') delete safe.code;

  const payload = redactFields(safe) ?? safe;

  if (appLogger) {
    if (event.includes('.error')) {
      appLogger.logError({
        errorKind: 'auth.ui.error',
        message: event,
        context: payload,
        screen: 'Auth',
      });
      return;
    }

    appLogger.logUiAction({
      actionId: event,
      screen: 'Auth',
      params: payload,
    });
  }

  if (allowConsole) {
    console.info('[authUI]', { event, ...payload });
  }
}
