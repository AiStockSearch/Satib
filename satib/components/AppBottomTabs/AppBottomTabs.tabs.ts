import { SymbolView } from 'expo-symbols';
import React from 'react';

import { defineMessage } from '@lingui/core/macro';
import type { MessageDescriptor } from '@lingui/core';

import type { AppTabKey } from './AppBottomTabs.types';
import { APP_ROUTER } from '@/constants/ROUTER';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];
export type TabIconName = NonNullable<Extract<SymbolViewName, object>>;

export type AppBottomTabsTabItem = {
  key: AppTabKey;
  label: MessageDescriptor;
  icon: TabIconName;
  activeShape: 'left' | 'mid' | 'right';
};

export const TAB_ITEMS: ReadonlyArray<AppBottomTabsTabItem> = [
  {
    key: APP_ROUTER.Home,
    label: defineMessage`Главная`,
    icon: { ios: 'house', android: 'home', web: 'home' },
    activeShape: 'left',
  },
  {
    key: APP_ROUTER.Favorites,
    label: defineMessage`Избранное`,
    icon: { ios: 'heart', android: 'favorite', web: 'favorite' },
    activeShape: 'mid',
  },
  {
    key: APP_ROUTER.Chats,
    label: defineMessage`Чаты`,
    icon: { ios: 'message', android: 'chat', web: 'chat' },
    activeShape: 'mid',
  },
  {
    key: APP_ROUTER.Profile,
    label: defineMessage`Личный кабинет`,
    icon: { ios: 'person', android: 'person', web: 'person' },
    activeShape: 'right',
  },
];
