import type * as Notifications from 'expo-notifications';

import { PUSH_NON_CHAT_CHAT_ID } from './pushNotificationConstants';
import { normalizeExpoPushToPushReceivedMeta } from './expoPushNormalize';

function notif(data: unknown): Notifications.Notification {
  return {
    request: {
      content: { data: data as Record<string, unknown> },
      identifier: 'test-id',
      trigger: null as any,
    },
    date: 0,
  } as Notifications.Notification;
}

describe('normalizeExpoPushToPushReceivedMeta', () => {
  it.each([
    ['null data', notif(null), null],
    ['empty object → default notification', notif({}), { type: 'notification', chatId: PUSH_NON_CHAT_CHAT_ID }],
    [
      'explicit notification type',
      notif({ type: 'notification', notificationId: 'n1' }),
      {
        type: 'notification',
        chatId: PUSH_NON_CHAT_CHAT_ID,
        eventId: 'n1',
        payload: { notificationId: 'n1' },
      },
    ],
    [
      'kind fallback',
      notif({ kind: 'search_update' }),
      { type: 'search_update', chatId: PUSH_NON_CHAT_CHAT_ID },
    ],
    [
      'chat_message with chatId',
      notif({ type: 'chat_message', chatId: 'c1', messageId: 'm1' }),
      {
        type: 'chat_message',
        chatId: 'c1',
        payload: { messageId: 'm1' },
      },
    ],
    [
      'chat_message with chat_id',
      notif({ type: 'chat_message', chat_id: 'c2' }),
      { type: 'chat_message', chatId: 'c2' },
    ],
    ['chat_message missing chatId', notif({ type: 'chat_message' }), null],
    ['array data', notif([]), null],
  ] as const)('%s', (_label, input, expected) => {
    const out = normalizeExpoPushToPushReceivedMeta(input);
    if (expected === null) {
      expect(out).toBeNull();
      return;
    }
    expect(out).toMatchObject(expected as object);
  });

  it('returns null when content.data is absent', () => {
    const n = {
      request: { content: {}, identifier: 'x', trigger: null },
      date: 0,
    } as Notifications.Notification;
    expect(normalizeExpoPushToPushReceivedMeta(n)).toBeNull();
  });

  it('does not throw on garbage nested values (only allowlisted payload)', () => {
    const input = notif({
      type: 'notification',
      notificationId: 'nid',
      token: 'secret-token',
      password: 'x',
      nested: { a: 1 },
    });
    expect(() => normalizeExpoPushToPushReceivedMeta(input)).not.toThrow();
    const out = normalizeExpoPushToPushReceivedMeta(input);
    expect(out?.payload?.notificationId).toBe('nid');
    expect(out?.payload).not.toHaveProperty('token');
    expect(out?.payload).not.toHaveProperty('password');
    expect(out?.payload).not.toHaveProperty('nested');
  });
});
