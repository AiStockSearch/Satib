import { invalidateNotificationListQueries } from './notificationQueriesInvalidate';

describe('invalidateNotificationListQueries', () => {
  it('invalidates feed prefix and unread count', () => {
    const invalidateQueries = jest.fn();
    invalidateNotificationListQueries({ invalidateQueries });
    expect(invalidateQueries).toHaveBeenCalledTimes(2);
    expect(invalidateQueries).toHaveBeenNthCalledWith(1, { queryKey: ['notification', 'feed'] });
    expect(invalidateQueries).toHaveBeenNthCalledWith(2, { queryKey: ['notification', 'unreadCount'] });
  });
});
