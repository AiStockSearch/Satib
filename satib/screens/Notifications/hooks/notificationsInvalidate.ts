import type { QueryClient } from '@tanstack/react-query';

import { invalidateNotificationListQueries } from '@/api/notification/notificationQueriesInvalidate';

/**
 * Фабрика хендлера для тестов / точечных вызовов.
 * В рантайме инвалидация по `notifications:invalidate` идёт через
 * `useDebouncedNotificationQueryInvalidation` в `AppWrapper`.
 */
export function getNotificationsInvalidateHandler(params: {
  invalidateQueries: QueryClient['invalidateQueries'];
}) {
  return () => invalidateNotificationListQueries({ invalidateQueries: params.invalidateQueries });
}
