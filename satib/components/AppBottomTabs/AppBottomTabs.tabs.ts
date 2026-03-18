import { SymbolView } from 'expo-symbols';
import React from 'react';

import type { AppTabKey } from './AppBottomTabs.types';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];
export type TabIconName = NonNullable<Extract<SymbolViewName, object>>;

export type AppBottomTabsTabItem = {
  key: AppTabKey;
  label: string;
  icon: TabIconName;
  activeShape: 'left' | 'mid' | 'right';
};

export const TAB_ITEMS: ReadonlyArray<AppBottomTabsTabItem> = [
  {
    key: 'Home',
    label: 'Главная',
    icon: { ios: 'house', android: 'home', web: 'home' },
    activeShape: 'left',
  },
  {
    key: 'Favorites',
    label: 'Избранное',
    icon: { ios: 'heart', android: 'favorite', web: 'favorite' },
    activeShape: 'mid',
  },
  {
    key: 'Chats',
    label: 'Чаты',
    icon: { ios: 'message', android: 'chat', web: 'chat' },
    activeShape: 'mid',
  },
  {
    key: 'Profile',
    label: 'Личный кабинет',
    icon: { ios: 'person', android: 'person', web: 'person' },
    activeShape: 'right',
  },
];
