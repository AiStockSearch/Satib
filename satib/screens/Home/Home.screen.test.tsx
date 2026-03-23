import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  return {
    __esModule: true,
    default: { View },
    useSharedValue: (initial: number) => ({ value: initial }),
    interpolate: (_value: number, _inputRange: number[], outputRange: number[]) =>
      outputRange[Math.min(2, outputRange.length - 1)] ?? 0,
    Extrapolation: { CLAMP: 'clamp' },
    FadeInDown: { duration: () => ({}) },
    FadeOutUp: { duration: () => ({}) },
  };
});

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({ children, testID, style }: { children: React.ReactNode; testID?: string; style?: unknown }) =>
      React.createElement(View, { testID, style }, children),
  };
});

jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react');
  const { View } = require('react-native');

  function MockCarousel({
    data,
    renderItem,
  }: {
    data: Array<{ id: string }>;
    renderItem: (args: { item: (typeof data)[number]; index: number }) => React.ReactNode;
  }) {
    return (
      <View testID='home-accordion-carousel-mock'>
        {data.map((item, index) => (
          <View key={item.id}>{renderItem({ item, index })}</View>
        ))}
      </View>
    );
  }

  return { __esModule: true, default: MockCarousel };
});

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import { HomeView } from './Home.screen';
import type { HomeViewModel } from './Home.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const minimalVm: HomeViewModel = {
  title: 'Главная',
  subtitle: 'Подзаголовок',
  categories: [
    { id: 'c1', label: 'Кат 1', offer: { id: 'o1', title: 'О1', subtitle: 'описание', priceText: '' } },
  ],
  accordionTitle: 'Аккордеон',
  accordionItems: [{ id: 'a1', title: 'Карта 1', subtitle: 'текст', priceText: '' }],
  featuredTitle: 'Избранное',
  featuredItems: [{ id: 'f1', title: 'Ф1', subtitle: 'ф', priceText: '' }],
  recommendationsTitle: 'Рекомендации',
  recommendationsItems: [{ id: 'r1', title: 'Р1', subtitle: 'р', priceText: '' }],
};

const defaultHeaderActions: AppHeaderAction[] = [
  {
    key: 'notifications',
    testID: 'home-notifications-button',
    accessibilityLabel: 'Уведомления',
    icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
    onPress: jest.fn(),
    badge: 'dot',
  },
];

function renderHomeView(onPressItem = jest.fn(), onPressCategory = jest.fn()) {
  return render(
    <LinguiProvider>
      <HomeView
        vm={minimalVm}
        onPressItem={onPressItem}
        onPressCategory={onPressCategory}
        appHeaderRightActions={defaultHeaderActions}
      />
    </LinguiProvider>
  );
}

describe('HomeView (Home.screen)', () => {
  it('renders shell and main home blocks', () => {
    const { getByTestId, getByText } = renderHomeView();

    expect(getByTestId('home-screen')).toBeTruthy();
    expect(getByTestId('home-app-header')).toBeTruthy();
    expect(getByTestId('home-search-input')).toBeTruthy();
    expect(getByTestId('home-notifications-button')).toBeTruthy();
    expect(getByTestId('home-subcategories-carousel')).toBeTruthy();
    expect(getByTestId('home-accordion-block')).toBeTruthy();
    expect(getByTestId('home-featured-horizontal')).toBeTruthy();
    expect(getByTestId('home-main-section-list')).toBeTruthy();
    expect(getByText('Избранное')).toBeTruthy();
  });
});
