import type * as Notifications from 'expo-notifications';

import type { AppEventMap } from '@/core/events/events.types';

import { PUSH_NON_CHAT_CHAT_ID } from './pushNotificationConstants';

const PAYLOAD_ALLOW = new Set([
  'notificationId',
  'id',
  'eventId',
  'messageId',
  'kind',
  'sourceType',
  'sourceService',
  'sourceEventId',
]);

function pickNonEmptyString(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined;
  const t = v.trim();
  return t.length > 0 ? t : undefined;
}

function resolveLogicalType(data: Record<string, unknown>): string {
  const raw = data.type ?? data.kind;
  if (typeof raw === 'string') {
    const t = raw.trim();
    if (t.length > 0) return t;
  }
  return 'notification';
}

function buildSafePayload(data: Record<string, unknown>): Record<string, unknown> | undefined {
  const out: Record<string, unknown> = {};
  for (const key of PAYLOAD_ALLOW) {
    if (!(key in data)) continue;
    const v = data[key];
    if (typeof v === 'string' && v.length > 0) {
      out[key] = v;
      continue;
    }
    if (typeof v === 'number' && Number.isFinite(v)) {
      out[key] = v;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/**
 * Maps Expo foreground/background `Notification` to `AppEventMap['push:received']`.
 * Returns `null` when `data` is missing or unusable (no throw — TC-F3).
 */
export function normalizeExpoPushToPushReceivedMeta(
  notification: Notifications.Notification
): AppEventMap['push:received'] | null {
  const raw = notification.request?.content?.data;
  if (raw === null || raw === undefined) return null;
  if (typeof raw !== 'object' || Array.isArray(raw)) return null;

  const data = raw as Record<string, unknown>;
  const logicalType = resolveLogicalType(data);

  let chatId: string;
  if (logicalType === 'chat_message') {
    const cid = pickNonEmptyString(data.chatId) ?? pickNonEmptyString(data.chat_id);
    if (!cid) return null;
    chatId = cid;
  } else {
    chatId = PUSH_NON_CHAT_CHAT_ID;
  }

  const eventId =
    pickNonEmptyString(data.eventId) ?? pickNonEmptyString(data.notificationId) ?? pickNonEmptyString(data.id);
  const createdAt = pickNonEmptyString(data.createdAt) ?? pickNonEmptyString(data.created_at);
  const payload = buildSafePayload(data);

  return {
    type: logicalType,
    chatId,
    ...(eventId !== undefined ? { eventId } : {}),
    ...(createdAt !== undefined ? { createdAt } : {}),
    ...(payload !== undefined ? { payload } : {}),
  };
}
