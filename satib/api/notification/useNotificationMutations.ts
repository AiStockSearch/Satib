import { useMutation, useQueryClient } from '@tanstack/react-query';

import { notificationApi } from './notificationApi';
import { notificationFeedQueryKey } from './useNotificationFeedQuery';
import { notificationUnreadCountQueryKey } from './useNotificationUnreadCountQuery';

export function useMarkNotificationReadMutation(deps?: { onlyUnread?: boolean; limit?: number }) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationApi.markRead(id),
    onSuccess: (result) => {
      // Source of truth for badge: server-provided unreadCount.
      qc.setQueryData(notificationUnreadCountQueryKey(), { count: result.unreadCount });
      void qc.invalidateQueries({ queryKey: notificationFeedQueryKey({ onlyUnread: deps?.onlyUnread, limit: deps?.limit }) });
    },
  });
}

export function useDismissNotificationMutation(deps?: { onlyUnread?: boolean; limit?: number }) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationApi.dismiss(id),
    onSuccess: (result) => {
      qc.setQueryData(notificationUnreadCountQueryKey(), { count: result.unreadCount });
      void qc.invalidateQueries({ queryKey: notificationFeedQueryKey({ onlyUnread: deps?.onlyUnread, limit: deps?.limit }) });
    },
  });
}

export function useReadAllNotificationsMutation(deps?: { onlyUnread?: boolean; limit?: number }) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => notificationApi.readAll(),
    onSuccess: (result) => {
      qc.setQueryData(notificationUnreadCountQueryKey(), { count: result.unreadCount });
      void qc.invalidateQueries({ queryKey: notificationFeedQueryKey({ onlyUnread: deps?.onlyUnread, limit: deps?.limit }) });
    },
  });
}

