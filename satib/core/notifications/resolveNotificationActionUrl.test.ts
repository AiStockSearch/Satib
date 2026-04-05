import { APP_ROUTER } from '@/constants/ROUTER';

import { resolveNotificationActionUrl } from './resolveNotificationActionUrl';

describe('resolveNotificationActionUrl', () => {
  it('returns none for empty or whitespace', () => {
    expect(resolveNotificationActionUrl('').kind).toBe('none');
    expect(resolveNotificationActionUrl('   ').kind).toBe('none');
  });

  it('returns none for unknown scheme', () => {
    expect(resolveNotificationActionUrl('http://satib.uz/notifications').kind).toBe('none');
    expect(resolveNotificationActionUrl('ftp://x').kind).toBe('none');
  });

  it('returns none for https on non-allowed host', () => {
    expect(resolveNotificationActionUrl('https://evil.example/phish').kind).toBe('none');
  });

  it('resolves satib://notifications', () => {
    expect(resolveNotificationActionUrl('satib://notifications')).toEqual({
      kind: 'navigate',
      payload: { screen: APP_ROUTER.Notifications },
    });
  });

  it('resolves /notifications path', () => {
    expect(resolveNotificationActionUrl('/notifications')).toEqual({
      kind: 'navigate',
      payload: { screen: APP_ROUTER.Notifications },
    });
  });

  it('resolves satib:///notifications (path-only)', () => {
    expect(resolveNotificationActionUrl('satib:///notifications')).toEqual({
      kind: 'navigate',
      payload: { screen: APP_ROUTER.Notifications },
    });
  });

  it('resolves home and feed to HomeFeed', () => {
    expect(resolveNotificationActionUrl('satib://home')).toEqual({
      kind: 'navigate',
      payload: {
        screen: APP_ROUTER.Home,
        params: { screen: APP_ROUTER.HomeFeed },
      },
    });
  });

  it('resolves settings via Profile stack', () => {
    expect(resolveNotificationActionUrl('satib://settings')).toEqual({
      kind: 'navigate',
      payload: {
        screen: APP_ROUTER.Profile,
        params: { screen: APP_ROUTER.Settings },
      },
    });
  });

  it('resolves details with itemId query', () => {
    expect(resolveNotificationActionUrl('satib://details?itemId=abc-1')).toEqual({
      kind: 'navigate',
      payload: { screen: APP_ROUTER.Details, params: { itemId: 'abc-1' } },
    });
  });

  it('resolves /details/<id>', () => {
    expect(resolveNotificationActionUrl('/details/xyz')).toEqual({
      kind: 'navigate',
      payload: { screen: APP_ROUTER.Details, params: { itemId: 'xyz' } },
    });
  });

  it('returns none for details without id', () => {
    expect(resolveNotificationActionUrl('satib://details').kind).toBe('none');
  });

  it('resolves chat dialog with chatId', () => {
    expect(resolveNotificationActionUrl('satib://chat?chatId=c1&title=Hello')).toEqual({
      kind: 'navigate',
      payload: {
        screen: APP_ROUTER.Chats,
        params: {
          screen: APP_ROUTER.ChatDialog,
          params: { chatId: 'c1', title: 'Hello' },
        },
      },
    });
  });

  it('resolves chat dialog with listingId for header deep link', () => {
    expect(
      resolveNotificationActionUrl('satib://chat?chatId=c1&title=Hello&listingId=lst-42')
    ).toEqual({
      kind: 'navigate',
      payload: {
        screen: APP_ROUTER.Chats,
        params: {
          screen: APP_ROUTER.ChatDialog,
          params: { chatId: 'c1', title: 'Hello', listingId: 'lst-42' },
        },
      },
    });
  });

  it('returns none for chat without chatId', () => {
    expect(resolveNotificationActionUrl('satib://chat').kind).toBe('none');
  });

  it('resolves https allowed host /app/notifications', () => {
    expect(resolveNotificationActionUrl('https://dev.satib.uz/app/notifications')).toEqual({
      kind: 'navigate',
      payload: { screen: APP_ROUTER.Notifications },
    });
  });

  it('returns none for unknown path on allowed https host', () => {
    expect(resolveNotificationActionUrl('https://satib.uz/unknown/path').kind).toBe('none');
  });

  it('returns none for unknown satib host', () => {
    expect(resolveNotificationActionUrl('satib://unknown-screen').kind).toBe('none');
  });
});
