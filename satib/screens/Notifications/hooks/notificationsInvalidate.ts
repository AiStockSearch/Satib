export function getNotificationsInvalidateHandler(params: {
  invalidateQueries: (args: { queryKey: unknown[] }) => Promise<unknown> | unknown;
  onlyUnread: boolean;
  limit: number;
}) {
  return () => {
    // Локально описываем keys, чтобы не тянуть весь api/notification граф зависимостей в unit-тесты.
    void params.invalidateQueries({
      queryKey: ['notification', 'feed', { onlyUnread: params.onlyUnread, limit: params.limit }],
    });
    void params.invalidateQueries({ queryKey: ['notification', 'unreadCount'] });
  };
}

