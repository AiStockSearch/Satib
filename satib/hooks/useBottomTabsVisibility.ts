import { useCallback } from 'react';
import { uiEventBus } from '@/core/events/uiEventBus';

export function useBottomTabsVisibility() {
  const hideBottomTabs = useCallback(() => {
    uiEventBus.emit('ui:bottom-tabs:hide', undefined);
  }, []);

  const showBottomTabs = useCallback(() => {
    uiEventBus.emit('ui:bottom-tabs:show', undefined);
  }, []);

  return { hideBottomTabs, showBottomTabs };
}
