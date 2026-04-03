import { NOTIFICATION_QUERY_ROOT } from '@/api/notification/notificationQueryKeys';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

import { clearPushStagingStore } from './pushNotificationStaging';

/**
 * При переходе signed-in → signed-out: сброс кэша React Query по уведомлениям и MMKV-очереди пушей (RFC Phase C3, TC-F4).
 */
export function NotificationSessionCleanup(): null {
  const { isSignedIn } = useAuth();
  const qc = useQueryClient();
  const wasSignedInRef = useRef(false);

  useEffect(() => {
    if (wasSignedInRef.current && !isSignedIn) {
      void qc.removeQueries({ queryKey: NOTIFICATION_QUERY_ROOT });
      clearPushStagingStore();
    }
    wasSignedInRef.current = isSignedIn;
  }, [isSignedIn, qc]);

  return null;
}
