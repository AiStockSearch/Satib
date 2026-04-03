/**
 * Корень всех React Query ключей модуля уведомлений.
 * Использование: `queryClient.removeQueries({ queryKey: NOTIFICATION_QUERY_ROOT })` при logout (C3).
 */
export const NOTIFICATION_QUERY_ROOT = ['notification'] as const;
