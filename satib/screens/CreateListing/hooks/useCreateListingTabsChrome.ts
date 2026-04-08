import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

export function useCreateListingTabsChrome(): void {
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();

  useFocusEffect(
    useCallback(() => {
      hideBottomTabs();
      return () => showBottomTabs();
    }, [hideBottomTabs, showBottomTabs]),
  );
}

