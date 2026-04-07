import { useCallback } from 'react';

import { bottomTabsAcquireHidden, bottomTabsReleaseHidden } from '@/utils/bottomTabsVisibilityLock';

export function useBottomTabsVisibility() {
  const hideBottomTabs = useCallback(() => {
    bottomTabsAcquireHidden();
  }, []);

  const showBottomTabs = useCallback(() => {
    bottomTabsReleaseHidden();
  }, []);

  return { hideBottomTabs, showBottomTabs };
}
