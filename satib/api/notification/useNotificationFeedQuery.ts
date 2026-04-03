import { useInfiniteQuery } from '@tanstack/react-query';

import { notificationApi } from './notificationApi';
import type { NotificationFeedQuery, NotificationFeedResponseDto } from './notification.types';

export const notificationFeedQueryKey = (input: Omit<NotificationFeedQuery, 'cursor'> = {}) =>
  ['notification', 'feed', { onlyUnread: Boolean(input.onlyUnread), limit: input.limit ?? 20 }] as const;

export function useNotificationFeedQuery(
  input: Omit<NotificationFeedQuery, 'cursor'> = {},
  options?: { enabled?: boolean }
) {
  return useInfiniteQuery({
    queryKey: notificationFeedQueryKey(input),
    enabled: options?.enabled ?? true,
    queryFn: ({ pageParam }) =>
      notificationApi.getFeed({
        onlyUnread: input.onlyUnread,
        limit: input.limit,
        cursor: typeof pageParam === 'string' ? pageParam : undefined,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage: NotificationFeedResponseDto) => lastPage.nextCursor ?? undefined,
    retry: 1,
  });
}

