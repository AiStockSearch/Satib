import type { QueryClient } from '@tanstack/react-query';

import { getNotificationsInvalidateHandler } from '../notificationsInvalidate';

describe('getNotificationsInvalidateHandler', () => {
  it('invalidates feed (prefix) and unread count queries', () => {
    const invalidateQueries = jest.fn() as unknown as QueryClient['invalidateQueries'];

    const handler = getNotificationsInvalidateHandler({
      invalidateQueries,
    });

    handler();

    expect(invalidateQueries).toHaveBeenCalledTimes(2);
    expect(invalidateQueries).toHaveBeenNthCalledWith(1, { queryKey: ['notification', 'feed'] });
    expect(invalidateQueries).toHaveBeenNthCalledWith(2, { queryKey: ['notification', 'unreadCount'] });
  });
});

