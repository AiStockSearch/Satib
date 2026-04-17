/// <reference types="jest" />
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeScreen } from '../Home.connected';

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: jest.fn(),
    }),
  };
});

jest.mock('@/core/runtime', () => ({
  withRuntimeSafeScreen: (Component: React.ComponentType) => Component,
}));

jest.mock('@/core/logger', () => ({
  uiLogInfo: jest.fn(),
}));

jest.mock('@/api/notification', () => ({
  useNotificationUnreadCountQuery: () => ({ data: { count: 0 } }),
}));

jest.mock('@/features/favorites', () => ({
  useHomeRecommendationsFavoriteControls: () => null,
}));

jest.mock('@/components/Modal', () => ({
  PushNotificationPromptModal: () => null,
}));

jest.mock('../hooks', () => ({
  useHomeCustomText: () => ({
    headerCopy: { searchTitle: 'Поиск', searchPlaceholder: 'Поиск...' },
    screenCopy: {},
    vmCopy: {},
    adsCopy: {},
    pushPromptCopy: {},
    pushPromptA11yCopy: {},
    favoritesChrome: {
      addFavoriteAccessibilityLabel: 'add',
      removeFavoriteAccessibilityLabel: 'remove',
    },
    featuredMarketingPlaceholder: { title: '', badgeLabel: '' },
  }),
  useHomeBackendViewModel: () => ({
    vm: {},
    isInitialLoading: false,
    isFetching: false,
    isAllEmpty: false,
    status: {},
    canLoadMoreRecommendations: false,
    onLoadMoreRecommendations: () => undefined,
    onRetryAll: () => undefined,
  }),
  useHomeNavigationHandlers: () => ({
    onPressItem: () => undefined,
    onPressCategory: () => undefined,
    onPressNotifications: () => undefined,
  }),
  useHomeHeaderActions: () => [],
  useHomeNotificationPushPrompt: () => ({
    modalVisible: false,
    modalTitle: '',
    modalBody: '',
    queueCurrent: 1,
    queueTotal: 1,
    pagerDots: null,
    bodyPreviewSeen: false,
    onQueuePrev: () => undefined,
    onQueueNext: () => undefined,
    primaryLabel: '',
    secondaryLabel: '',
    onPrimaryPress: () => undefined,
    onSecondaryPress: () => undefined,
    primaryLoading: false,
  }),
}));

jest.mock('../Home.screen', () => ({
  HomeView: ({ onPressSearchMenu }: { onPressSearchMenu: () => void }) => {
    const React = require('react');
    const { Pressable, Text } = require('react-native');
    return (
      <Pressable testID='home-search-menu' onPress={onPressSearchMenu}>
        <Text>Search</Text>
      </Pressable>
    );
  },
}));

describe('Home search navigation', () => {
  it('pressing home-search-menu navigates to HomeSearch', () => {
    const navigate = jest.fn();

    const { getByTestId } = render(<HomeScreen navigation={{ navigate } as never} route={{} as never} />);

    fireEvent.press(getByTestId('home-search-menu'));

    expect(navigate).toHaveBeenCalledWith('HomeSearch', undefined);
  });
});
