import { useCallback, useRef } from 'react';

import { useEventBusListener } from '@/core/react/AppCoreProvider';

/**
 * Push / WebSocket / любой `eventBus.emit('my-ads:invalidate')` → перезагрузка списка.
 * `reload` держим через ref, чтобы не переподписываться на каждый рендер.
 */
export function useMyAdsRemoteInvalidateSubscription(params: { reload: () => void }) {
  const reloadRef = useRef(params.reload);
  reloadRef.current = params.reload;

  const onInvalidate = useCallback(() => {
    reloadRef.current();
  }, []);

  useEventBusListener('my-ads:invalidate', onInvalidate);
}
