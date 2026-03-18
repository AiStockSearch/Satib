import React, { forwardRef, memo, useImperativeHandle, useState } from 'react';

import type { AppBottomTabsRef, AppTabKey } from './AppBottomTabs.types';
import { AppBottomTabsView } from './AppBottomTabs.view';
import { APP_ROUTER } from '@/constants/ROUTER';

export type AppBottomTabsProps = {
  activeTab?: AppTabKey;
  onTabPress: (tab: AppTabKey) => void;
  onTabLongPress?: (tab: AppTabKey) => void;
  onCtaPress: () => void;
  unreadChats?: boolean;
  visible?: boolean;
  testID?: string;
};

export const AppBottomTabs = memo(
  forwardRef<AppBottomTabsRef, AppBottomTabsProps>(function AppBottomTabs(
    {
      activeTab: activeTabProp,
      onTabPress,
      onTabLongPress,
      onCtaPress,
      unreadChats,
      visible = true,
      testID,
    },
    ref
  ) {
    const [visibleState, setVisibleState] = useState(visible);

    useImperativeHandle(
      ref,
      () => ({
        setActiveTab: (tab: AppTabKey) => onTabPress(tab),
        setVisible: (nextVisible: boolean) => setVisibleState(nextVisible),
      }),
      [onTabPress]
    );

    return (
      <AppBottomTabsView
        activeTab={activeTabProp ?? APP_ROUTER.Home}
        onTabPress={onTabPress}
        onTabLongPress={onTabLongPress}
        onCtaPress={onCtaPress}
        unreadChats={unreadChats}
        visible={visibleState}
        testID={testID}
      />
    );
  })
);
