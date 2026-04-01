import { useMutation, useQueryClient } from '@tanstack/react-query';

import { notificationApi } from './notificationApi';
import { notificationFeedQueryKey } from './useNotificationFeedQuery';
import { notificationUnreadCountQueryKey } from './useNotificationUnreadCountQuery';

function feedKey(deps?: { onlyUnread?: boolean; limit?: number }) {
  return notificationFeedQueryKey({ onlyUnread: deps?.onlyUnread, limit: deps?.limit });
}

export function useMarkNotificationReadMutation(deps?: { onlyUnread?: boolean; limit?: number }) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationApi.markRead(id),
    onSuccess: (result) => {
      qc.setQueryData(notificationUnreadCountQueryKey(), { count: result.unreadCount });
      void qc.invalidateQueries({ queryKey: feedKey(deps) });
    },
  });
}

export function useDismissNotificationMutation(deps?: { onlyUnread?: boolean; limit?: number }) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationApi.dismiss(id),
    onSuccess: (result) => {
      qc.setQueryData(notificationUnreadCountQueryKey(), { count: result.unreadCount });
      void qc.invalidateQueries({ queryKey: feedKey(deps) });
    },
  });
}

export function useReadAllNotificationsMutation(deps?: { onlyUnread?: boolean; limit?: number }) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => notificationApi.readAll(),
    onSuccess: (result) => {
      qc.setQueryData(notificationUnreadCountQueryKey(), { count: result.unreadCount });
      void qc.invalidateQueries({ queryKey: feedKey(deps) });
    },
  });
}
