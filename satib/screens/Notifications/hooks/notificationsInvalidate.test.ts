import { getNotificationsInvalidateHandler } from './notificationsInvalidate';

describe('getNotificationsInvalidateHandler', () => {
  it('invalidates feed and unread count queries', () => {
    const invalidateQueries = jest.fn();

    const handler = getNotificationsInvalidateHandler({
      invalidateQueries,
      onlyUnread: false,
      limit: 20,
    });

    handler();

    expect(invalidateQueries).toHaveBeenCalledTimes(2);
    expect(invalidateQueries.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        queryKey: expect.any(Array),
      })
    );
    expect(invalidateQueries.mock.calls[1][0]).toEqual(
      expect.objectContaining({
        queryKey: expect.any(Array),
      })
    );
  });
});

