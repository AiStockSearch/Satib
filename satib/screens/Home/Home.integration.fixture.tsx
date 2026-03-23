import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import { HomeView } from './Home.screen';
import type { HomeViewModel } from './Home.types';

const homeHeaderRightActionsStub: AppHeaderAction[] = [
  {
    key: 'notifications',
    testID: 'home-notifications-button',
    accessibilityLabel: 'Уведомления',
    icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
    onPress: () => undefined,
    badge: 'dot',
  },
];

/** Минимальный vm для Cosmos / визуальной проверки композиции Home. */
export const homeIntegrationMinimalVm: HomeViewModel = {
  title: 'Главная',
  subtitle: 'Подзаголовок',
  categories: [
    { id: 'c1', label: 'Категория', offer: { id: 'o1', title: 'Оффер', subtitle: 'описание', priceText: '' } },
  ],
  accordionTitle: 'Популярное',
  accordionItems: [
    { id: 'a1', title: 'Карта 1', subtitle: 'текст', priceText: '' },
    { id: 'a2', title: 'Карта 2', subtitle: 'ещё', priceText: '' },
  ],
  featuredTitle: 'Для вас',
  featuredItems: [{ id: 'f1', title: 'Избранное', subtitle: 'подзаголовок', priceText: '' }],
  recommendationsTitle: 'Рекомендации',
  recommendationsItems: [{ id: 'r1', title: 'Реко 1', subtitle: 'р', priceText: '' }],
};

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  MinimalView: () => (
    <WithProviders>
      <HomeView
        vm={homeIntegrationMinimalVm}
        onPressItem={() => undefined}
        onPressCategory={() => undefined}
        appHeaderRightActions={homeHeaderRightActionsStub}
      />
    </WithProviders>
  ),
};
