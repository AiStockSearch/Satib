import { redactFields } from './Logger';

type Fields = Record<string, unknown>;

function maskPhone(phone: string): string {
  const p = phone.trim();
  if (p.length <= 4) return '****';
  const tail = p.slice(-2);
  return `***${tail}`;
}

export function authUiLog(event: string, fields?: Fields): void {
  // UI логирование включаем только в dev, чтобы не шуметь в проде.
  // eslint-disable-next-line no-undef
  if (typeof __DEV__ !== 'undefined' && !__DEV__) return;

  const safe = { ...(fields ?? {}) };

  if (typeof safe.phone === 'string') safe.phone = maskPhone(safe.phone);
  if (typeof safe.nextPhone === 'string') safe.nextPhone = maskPhone(safe.nextPhone);

  // Никогда не логируем реальные коды/пароли
  if (typeof safe.code === 'string') delete safe.code;

  const payload = redactFields(safe) ?? safe;
  console.info('[authUI]', { event, ...payload });
}

