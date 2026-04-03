import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef } from 'react';

import { useEventBusListener } from '@/core/react/AppCoreProvider';

import { invalidateNotificationListQueries } from './notificationQueriesInvalidate';

/**
 * A5: схлопывание частых `notifications:invalidate` (push-шторм) в одну волну refetch.
 */
export const NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS = 400;

export function useDebouncedNotificationQueryInvalidation(): void {
  const qc = useQueryClient();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flush = useCallback(() => {
    timerRef.current = null;
    invalidateNotificationListQueries(qc);
  }, [qc]);

  useEventBusListener('notifications:invalidate', () => {
    if (timerRef.current != null) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(flush, NOTIFICATION_QUERY_INVALIDATE_DEBOUNCE_MS);
  });

  useEffect(
    () => () => {
      if (timerRef.current != null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    },
    []
  );
}
