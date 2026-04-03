import { useQuery } from '@tanstack/react-query';

import { notificationApi } from './notificationApi';

export const notificationUnreadCountQueryKey = () => ['notification', 'unreadCount'] as const;

export type UseNotificationUnreadCountQueryOptions = {
  /** По умолчанию `true`. На экранах вроде Profile отключаем при `!isSignedIn`. */
  enabled?: boolean;
};

export function useNotificationUnreadCountQuery(options?: UseNotificationUnreadCountQueryOptions) {
  return useQuery({
    queryKey: notificationUnreadCountQueryKey(),
    queryFn: () => notificationApi.getUnreadCount(),
    retry: 1,
    staleTime: 30_000,
    enabled: options?.enabled ?? true,
  });
}

