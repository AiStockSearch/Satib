import { useQuery } from '@tanstack/react-query';

import { notificationApi } from './notificationApi';

export const notificationUnreadCountQueryKey = () => ['notification', 'unreadCount'] as const;

export function useNotificationUnreadCountQuery() {
  return useQuery({
    queryKey: notificationUnreadCountQueryKey(),
    queryFn: () => notificationApi.getUnreadCount(),
    retry: 1,
    staleTime: 30_000,
  });
}

