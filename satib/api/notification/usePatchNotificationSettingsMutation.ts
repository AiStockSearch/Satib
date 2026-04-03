import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { NotificationChannelSettingsPatchDto } from './notification.types';
import { notificationApi } from './notificationApi';
import { notificationSettingsQueryKey } from './useNotificationSettingsQuery';

export function usePatchNotificationSettingsMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: NotificationChannelSettingsPatchDto) => notificationApi.patchSettings(patch),
    onSuccess: (data) => {
      qc.setQueryData(notificationSettingsQueryKey(), data);
    },
  });
}
