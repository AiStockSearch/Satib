/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '../../i18n/LinguiProvider';

import { HomeScreen } from './Home.connected';

jest.mock('./hooks', () => ({
  useHomeBackendViewModel: () => ({
    vm: {
      title: 'Главная',
      subtitle: 'Подзаголовок',
      categories: [
        { id: 'cat-transport', label: 'Транспорт', offer: { id: 'transport-1', title: 'О1', subtitle: 'описание', priceText: '' } },
        { id: 'cat-real-estate', label: 'Недвижимость', offer: { id: 'real-estate-1', title: 'О2', subtitle: 'описание', priceText: '' } },
      ],
      accordionTitle: 'Аккордеон',
      accordionItems: [{ id: 'a1', title: 'Карта 1', subtitle: 'текст', priceText: '' }],
      featuredTitle: 'Избранное',
      featuredItems: [{ id: 'f1', title: 'Ф1', subtitle: 'ф', priceText: '' }],
      recommendationsTitle: 'Рекомендации',
      recommendationsItems: [{ id: 'r1', title: 'Р1', subtitle: 'р', priceText: '' }],
    },
    isInitialLoading: false,
    isFetching: false,
    isAllEmpty: false,
    status: {
      subcategories: { isLoading: false, isError: false, isEmpty: false },
      accordion: { isLoading: false, isError: false, isEmpty: false },
      featured: { isLoading: false, isError: false, isEmpty: false },
      recommendations: { isLoading: false, isError: false, isEmpty: false },
    },
    canLoadMoreRecommendations: false,
    onLoadMoreRecommendations: () => undefined,
    onRetryAll: () => undefined,
  }),
  useHomeNavigationHandlers: (navigate: (screen: string, params?: unknown) => void) => ({
    onPressItem: (item: any) => navigate('Details', { itemId: item.id }),
    onPressCategory: (category: any) => {
      if (category.id === 'cat-real-estate') {
        navigate('RealEstateCategory');
        return;
      }
      navigate('Details', { itemId: category.offer.id });
    },
    onPressNotifications: () => navigate('Notifications'),
  }),
  useHomeHeaderActions: (params: { onPressNotifications: () => void }) => [
    {
      key: 'notifications',
      testID: 'home-notifications-button',
      accessibilityLabel: 'Уведомления',
      icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
      onPress: params.onPressNotifications,
      badge: 'dot',
    },
  ],
}));

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 0 } }),
  notificationUnreadCountQueryKey: () => ['notifications', 'unread-count'],
}));

jest.mock('@/core/react/AppCoreProvider', () => ({
  useEventBusListener: () => undefined,
}));

jest.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({
    invalidateQueries: jest.fn(),
  }),
}));

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-reanimated-carousel', () => {
  const React = require('react');
  const { View } = require('react-native');

  function MockCarousel({ data, renderItem }: { data: { id: string }[]; renderItem: (a: { item: unknown }) => React.ReactNode }) {
    return (
      <View testID='home-accordion-carousel-mock'>
        {data.map((item) => (
          <View key={item.id}>{renderItem({ item })}</View>
        ))}
      </View>
    );
  }

  return { __esModule: true, default: MockCarousel };
});

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: {},
  useSharedValue: (initial: number) => ({ value: initial }),
  interpolate: (_value: number, _inputRange: number[], outputRange: number[]) =>
    outputRange[Math.min(2, outputRange.length - 1)] ?? 0,
  Extrapolation: { CLAMP: 'clamp' },
}));

jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({ children, testID, style }: { children: React.ReactNode; testID?: string; style?: unknown }) =>
      React.createElement(View, { testID, style }, children),
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

describe('HomeScreen (Home.connected)', () => {
  it('navigates to Notifications when user taps header bell button', () => {
    const navigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-notifications-button'));

    expect(navigate).toHaveBeenCalledWith('Notifications');
  });

  it('navigates to Details when user taps a non-real-estate category chip', () => {
    const navigate = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('home-subcategory-cat-transport'));

    expect(navigate).toHaveBeenCalledWith(
      'Details',
      expect.objectContaining({
        itemId: 'transport-1',
      })
    );
  });

  it('navigates to RealEstateCategory when user taps the real estate category chip', () => {
    const navigate = jest.fn();

    const { getAllByTestId } = render(
      <LinguiProvider>
        <HomeScreen navigation={{ navigate } as any} route={{} as any} />
      </LinguiProvider>
    );

    fireEvent.press(getAllByTestId('home-subcategory-cat-real-estate')[0]);

    expect(navigate).toHaveBeenCalledWith('RealEstateCategory');
  });
});
