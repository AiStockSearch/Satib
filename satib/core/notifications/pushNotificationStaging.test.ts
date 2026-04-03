import type * as Notifications from 'expo-notifications';

import { createSyncStorage } from '@/core/storage';

import { PUSH_NON_CHAT_CHAT_ID } from './pushNotificationConstants';
import {
  __resetPushNotificationStagingStorageForTests,
  acknowledgeNotificationPrompt,
  clearPushStagingStore,
  extractPushNotificationId,
  PUSH_NOTIFICATION_STAGING_JSON_KEY,
  readPushStagingState,
  recordPushStagingFromDelivery,
  removeStagingItemById,
} from './pushNotificationStaging';

function notif(overrides: Partial<Notifications.Notification> & { title?: string; body?: string }): Notifications.Notification {
  const { title, body, ...rest } = overrides;
  return {
    request: {
      content: {
        data: {},
        ...(title !== undefined ? { title } : {}),
        ...(body !== undefined ? { body } : {}),
      },
      identifier: 'id1',
      trigger: null as any,
      ...(rest.request as object),
    },
    date: 0,
    ...rest,
  } as Notifications.Notification;
}

describe('pushNotificationStaging', () => {
  beforeEach(() => {
    __resetPushNotificationStagingStorageForTests();
  });

  it('extractPushNotificationId prefers eventId', () => {
    expect(
      extractPushNotificationId({
        type: 'notification',
        chatId: PUSH_NON_CHAT_CHAT_ID,
        eventId: 'e1',
        payload: { notificationId: 'n2', id: 'n3' },
      })
    ).toBe('e1');
  });

  it('extractPushNotificationId falls back to payload.notificationId', () => {
    expect(
      extractPushNotificationId({
        type: 'notification',
        chatId: PUSH_NON_CHAT_CHAT_ID,
        payload: { notificationId: 'n2' },
      })
    ).toBe('n2');
  });

  it('extractPushNotificationId returns null when no id', () => {
    expect(
      extractPushNotificationId({
        type: 'notification',
        chatId: PUSH_NON_CHAT_CHAT_ID,
      })
    ).toBeNull();
  });

  it('recordPushStagingFromDelivery skips non-notification type', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-skip' });
    recordPushStagingFromDelivery({
      storage,
      meta: { type: 'chat_message', chatId: 'c1' },
      notification: notif({}),
      isSignedIn: true,
    });
    expect(storage.getJson(PUSH_NOTIFICATION_STAGING_JSON_KEY)).toBeNull();
  });

  it('dedupes by id (newest first)', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-dedup' });
    const metaBase = {
      type: 'notification' as const,
      chatId: PUSH_NON_CHAT_CHAT_ID,
      eventId: 'n1',
    };

    recordPushStagingFromDelivery({
      storage,
      meta: metaBase,
      notification: notif({ title: 'A', body: '1' }),
      isSignedIn: true,
    });
    recordPushStagingFromDelivery({
      storage,
      meta: metaBase,
      notification: notif({ title: 'B', body: '2' }),
      isSignedIn: true,
    });

    const state = readPushStagingState(storage);
    expect(state?.items.length).toBe(1);
    expect(state?.items[0].title).toBe('B');
    expect(state?.items[0].body).toBe('2');
  });

  it('guest does not persist title/body', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-guest' });
    recordPushStagingFromDelivery({
      storage,
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'g1' },
      notification: notif({ title: 'Secret', body: 'Private' }),
      isSignedIn: false,
    });
    const state = readPushStagingState(storage);
    expect(state?.items[0].id).toBe('g1');
    expect(state?.items[0].title).toBeUndefined();
    expect(state?.items[0].body).toBeUndefined();
    expect(state?.promptPending).toBe(true);
  });

  it('acknowledgeNotificationPrompt clears promptPending but keeps items', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-ack' });
    recordPushStagingFromDelivery({
      storage,
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'a1' },
      notification: notif({}),
      isSignedIn: true,
    });
    expect(readPushStagingState(storage)?.promptPending).toBe(true);
    acknowledgeNotificationPrompt(storage);
    const after = readPushStagingState(storage);
    expect(after?.promptPending).toBe(false);
    expect(after?.items[0]?.id).toBe('a1');
  });

  it('clearPushStagingStore removes blob', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-clear' });
    recordPushStagingFromDelivery({
      storage,
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'x' },
      notification: notif({}),
      isSignedIn: true,
    });
    expect(readPushStagingState(storage)).not.toBeNull();
    clearPushStagingStore(storage);
    expect(readPushStagingState(storage)).toBeNull();
  });

  it('removeStagingItemById drops one id and clears when empty', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-remove' });
    recordPushStagingFromDelivery({
      storage,
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'a' },
      notification: notif({}),
      isSignedIn: true,
    });
    recordPushStagingFromDelivery({
      storage,
      meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: 'b' },
      notification: notif({}),
      isSignedIn: true,
    });
    expect(readPushStagingState(storage)?.items.map((x) => x.id)).toEqual(['b', 'a']);
    removeStagingItemById('b', storage);
    expect(readPushStagingState(storage)?.items.map((x) => x.id)).toEqual(['a']);
    removeStagingItemById('a', storage);
    expect(readPushStagingState(storage)).toBeNull();
  });

  it('caps list size', () => {
    const storage = createSyncStorage({ id: 'test-push-staging-cap' });
    for (let i = 0; i < 55; i++) {
      recordPushStagingFromDelivery({
        storage,
        meta: { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID, eventId: `id-${i}` },
        notification: notif({}),
        isSignedIn: true,
      });
    }
    expect(readPushStagingState(storage)?.items.length).toBe(50);
  });
});
