import type { NotificationChannelSettingsDto } from './notification.types';

function readBoolField(record: Record<string, unknown>, camelKey: string, snakeKey: string): boolean {
  const camel = record[camelKey];
  if (typeof camel === 'boolean') return camel;
  const snake = record[snakeKey];
  if (typeof snake === 'boolean') return snake;
  return false;
}

/**
 * Приводит тело ответа GET/PATCH settings к `NotificationChannelSettingsDto`.
 * Поддерживает camelCase (основной контракт) и snake_case с бэка.
 */
export function normalizeNotificationChannelSettingsDto(raw: unknown): NotificationChannelSettingsDto {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { emailEnabled: false, smsEnabled: false, pushEnabled: false };
  }
  const o = raw as Record<string, unknown>;
  return {
    emailEnabled: readBoolField(o, 'emailEnabled', 'email_enabled'),
    smsEnabled: readBoolField(o, 'smsEnabled', 'sms_enabled'),
    pushEnabled: readBoolField(o, 'pushEnabled', 'push_enabled'),
  };
}

export function isEmptySettingsResponseBody(data: unknown): boolean {
  if (data == null) return true;
  if (typeof data !== 'object' || Array.isArray(data)) return true;
  return Object.keys(data as object).length === 0;
}
