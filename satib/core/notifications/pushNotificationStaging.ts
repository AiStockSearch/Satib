import type * as Notifications from 'expo-notifications';

import type { AppEventMap } from '@/core/events/events.types';
import { createSyncStorage, type ISyncStorageAdapter } from '@/core/storage';

/** MMKV instance id; isolated from core DataStore snapshot. */
export const PUSH_NOTIFICATION_STAGING_STORAGE_ID = 'notifications.pushStaging.v1';

/**
 * JSON blob key inside {@link PUSH_NOTIFICATION_STAGING_STORAGE_ID}.
 * RFC: `notifications-global-state-push-ux-2026-04-03` § Local storage — не смешивать с `notificationsSettings.*`.
 */
export const PUSH_NOTIFICATION_STAGING_JSON_KEY = '@satib/notifications/pushStaging.v1';

const SCHEMA_VERSION = 1 as const;
const MAX_ITEMS = 50;

export type PushStagingItem = {
  id: string;
  receivedAt: string;
  /** Mirrors `push:received.type` (here always `notification` when persisted from current bridge). */
  logicalType: string;
  title?: string;
  body?: string;
};

export type PushStagingState = {
  schemaVersion: typeof SCHEMA_VERSION;
  items: PushStagingItem[];
  lastPushReceivedAt?: string;
  /**
   * Когда true — Home (после `isSignedIn`) может показать модалку с переходом в ленту уведомлений.
   * Guest-пуши выставляют флаг без title/body; UI не показывает приватный текст до входа (TC-D1).
   */
  promptPending?: boolean;
};

let defaultAdapter: ISyncStorageAdapter | null = null;

export function getPushNotificationStagingStorage(): ISyncStorageAdapter {
  if (!defaultAdapter) {
    defaultAdapter = createSyncStorage({ id: PUSH_NOTIFICATION_STAGING_STORAGE_ID });
  }
  return defaultAdapter;
}

/** Test-only reset of lazy singleton (Jest module isolation). */
export function __resetPushNotificationStagingStorageForTests(): void {
  defaultAdapter = null;
}

function pickNonEmptyString(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined;
  const t = v.trim();
  return t.length > 0 ? t : undefined;
}

/**
 * Stable id for dedup: `eventId` or allowlisted payload fields (no raw data dump).
 */
export function extractPushNotificationId(meta: AppEventMap['push:received']): string | null {
  const fromEvent = pickNonEmptyString(meta.eventId);
  if (fromEvent) return fromEvent;
  const p = meta.payload;
  if (!p || typeof p !== 'object') return null;
  const rec = p as Record<string, unknown>;
  const nid = pickNonEmptyString(rec.notificationId) ?? pickNonEmptyString(rec.id);
  return nid ?? null;
}

export function readPushStagingState(storage?: ISyncStorageAdapter): PushStagingState | null {
  const s = storage ?? getPushNotificationStagingStorage();
  const raw = s.getJson<PushStagingState>(PUSH_NOTIFICATION_STAGING_JSON_KEY);
  if (!raw || raw.schemaVersion !== SCHEMA_VERSION || !Array.isArray(raw.items)) return null;
  return {
    ...raw,
    promptPending: raw.promptPending === true,
  };
}

/** Скрыть промпт на Home без очистки очереди (после «Закрыть»). Экран Notifications по-прежнему делает полный `clearPushStagingStore`. */
export function acknowledgeNotificationPrompt(storage?: ISyncStorageAdapter): void {
  const s = storage ?? getPushNotificationStagingStorage();
  const state = readPushStagingState(s);
  if (!state) return;
  s.setJson<PushStagingState>(PUSH_NOTIFICATION_STAGING_JSON_KEY, {
    ...state,
    promptPending: false,
  });
}

export function clearPushStagingStore(storage?: ISyncStorageAdapter): void {
  const s = storage ?? getPushNotificationStagingStorage();
  s.removeItem(PUSH_NOTIFICATION_STAGING_JSON_KEY);
}

/** Удалить одну запись по id (EC-07 / карусель). Если список пуст — полный clear blob. */
export function removeStagingItemById(id: string, storage?: ISyncStorageAdapter): void {
  const s = storage ?? getPushNotificationStagingStorage();
  const state = readPushStagingState(s);
  if (!state) return;
  const next = state.items.filter((x) => x.id !== id);
  if (next.length === 0) {
    clearPushStagingStore(s);
    return;
  }
  s.setJson<PushStagingState>(PUSH_NOTIFICATION_STAGING_JSON_KEY, {
    ...state,
    items: next,
    promptPending: true,
  });
}

/** Заменить список (например после reconciliation); пустой — clear blob. */
export function replaceStagingItems(items: PushStagingItem[], storage?: ISyncStorageAdapter): void {
  const s = storage ?? getPushNotificationStagingStorage();
  if (items.length === 0) {
    clearPushStagingStore(s);
    return;
  }
  const prev = readPushStagingState(s);
  s.setJson<PushStagingState>(PUSH_NOTIFICATION_STAGING_JSON_KEY, {
    schemaVersion: SCHEMA_VERSION,
    items,
    lastPushReceivedAt: prev?.lastPushReceivedAt,
    promptPending: prev?.promptPending ?? true,
  });
}

/**
 * B1 staging: product inbox pushes only (`type === 'notification'`).
 * Guest: id + timestamps only — no title/body (EC-01).
 */
export function recordPushStagingFromDelivery(deps: {
  storage?: ISyncStorageAdapter;
  meta: AppEventMap['push:received'];
  notification: Notifications.Notification;
  isSignedIn: boolean;
}): void {
  if (deps.meta.type !== 'notification') return;

  const id = extractPushNotificationId(deps.meta);
  if (!id) return;

  const storage = deps.storage ?? getPushNotificationStagingStorage();
  const prev = readPushStagingState(storage);
  const base: PushStagingState = prev ?? { schemaVersion: SCHEMA_VERSION, items: [], promptPending: false };

  const receivedAt = new Date().toISOString();
  const title = deps.isSignedIn ? pickNonEmptyString(deps.notification.request?.content?.title) : undefined;
  const body = deps.isSignedIn ? pickNonEmptyString(deps.notification.request?.content?.body) : undefined;

  const nextItems = base.items.filter((x) => x.id !== id);
  nextItems.unshift({
    id,
    receivedAt,
    logicalType: deps.meta.type,
    ...(title !== undefined ? { title } : {}),
    ...(body !== undefined ? { body } : {}),
  });

  const capped = nextItems.slice(0, MAX_ITEMS);

  storage.setJson<PushStagingState>(PUSH_NOTIFICATION_STAGING_JSON_KEY, {
    ...base,
    items: capped,
    lastPushReceivedAt: receivedAt,
    promptPending: true,
  });
}
