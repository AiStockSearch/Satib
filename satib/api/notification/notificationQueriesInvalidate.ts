import type { QueryClient } from '@tanstack/react-query';

import { notificationUnreadCountQueryKey } from './useNotificationUnreadCountQuery';

/**
 * Инвалидация ленты уведомлений (все варианты onlyUnread/limit) и счётчика непрочитанных.
 * Не трогает `['notification','settings']` и прочие ключи вне feed/unread.
 */
export function invalidateNotificationListQueries(qc: Pick<QueryClient, 'invalidateQueries'>): void {
  void qc.invalidateQueries({ queryKey: ['notification', 'feed'] });
  void qc.invalidateQueries({ queryKey: notificationUnreadCountQueryKey() });
}
