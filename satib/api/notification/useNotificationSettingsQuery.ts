import { useQuery } from '@tanstack/react-query';

import { notificationApi } from './notificationApi';

export const notificationSettingsQueryKey = () => ['notification', 'settings'] as const;

export type UseNotificationSettingsQueryOpts = {
  enabled?: boolean;
};

export function useNotificationSettingsQuery(opts: UseNotificationSettingsQueryOpts = {}) {
  const { enabled = true } = opts;
  return useQuery({
    queryKey: notificationSettingsQueryKey(),
    queryFn: () => notificationApi.getSettings(),
    retry: 1,
    staleTime: 60_000,
    enabled,
  });
}
