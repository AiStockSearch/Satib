/// <reference types="jest" />

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

import { AppHeader } from './AppHeader';
import { APP_HEADER_LISTING_DETAIL_TEST_IDS, APP_HEADER_SEARCH_TEST_IDS } from './appHeaderTestIds';

const mockInsets = { top: 44, bottom: 0, left: 0, right: 0 };

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
  useSafeAreaInsets: () => mockInsets,
}));

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({
      children,
      testID,
      paddingTop,
    }: {
      children: React.ReactNode;
      testID?: string;
      paddingTop?: number;
    }) => React.createElement(View, { testID, style: { paddingTop } }, children),
  };
});

function renderHeader(ui: React.ReactElement) {
  return render(
    <SafeAreaProvider>
      <NavigationContainer>
        <AppRestyleProvider forcedScheme='light'>
          <LinguiProvider>{ui}</LinguiProvider>
        </AppRestyleProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

describe('AppHeader', () => {
  it('title default (no back): shows title text', () => {
    renderHeader(<AppHeader title='Избранное' testID='app-header-title-only' />);

    expect(screen.getByText('Избранное')).toBeTruthy();
    expect(screen.getByTestId('app-header-title-only')).toBeTruthy();
  });

  it('search + listing: input, menu, notification and callbacks', () => {
    const onChangeSearch = jest.fn();
    const onMenu = jest.fn();
    const onNotify = jest.fn();

    renderHeader(
      <AppHeader
        mode='search'
        variant='listing'
        title='Поиск'
        testID={APP_HEADER_SEARCH_TEST_IDS.root}
        searchQuery=''
        onChangeSearchQuery={onChangeSearch}
        searchPlaceholder='Поиск...'
        searchInputTestID={APP_HEADER_SEARCH_TEST_IDS.searchInput}
        searchMenuButtonTestID={APP_HEADER_SEARCH_TEST_IDS.searchMenu}
        onPressSearchMenu={onMenu}
        rightActions={[
          {
            key: 'bell',
            testID: APP_HEADER_SEARCH_TEST_IDS.actionNotifications,
            accessibilityLabel: 'Уведомления',
            icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
            badge: 'dot',
            onPress: onNotify,
          },
        ]}
      />
    );

    expect(screen.getByTestId(APP_HEADER_SEARCH_TEST_IDS.root)).toBeTruthy();
    expect(screen.getByPlaceholderText('Поиск...')).toBeTruthy();

    fireEvent.changeText(screen.getByTestId(APP_HEADER_SEARCH_TEST_IDS.searchInput), 'квартира');
    expect(onChangeSearch).toHaveBeenCalledWith('квартира');

    fireEvent.press(screen.getByTestId(APP_HEADER_SEARCH_TEST_IDS.searchMenu));
    expect(onMenu).toHaveBeenCalledTimes(1);

    fireEvent.press(screen.getByTestId(APP_HEADER_SEARCH_TEST_IDS.actionNotifications));
    expect(onNotify).toHaveBeenCalledTimes(1);
  });

  it('search: menu hidden when onPressSearchMenu omitted', () => {
    renderHeader(
      <AppHeader
        mode='search'
        title='Поиск'
        searchQuery=''
        searchInputTestID={APP_HEADER_SEARCH_TEST_IDS.searchInput}
      />
    );

    expect(screen.queryByTestId(APP_HEADER_SEARCH_TEST_IDS.searchMenu)).toBeNull();
  });

  it('listing: centered title and share/favorite actions (pinTrailing layout)', () => {
    const onShare = jest.fn();
    const onFavorite = jest.fn();

    renderHeader(
      <AppHeader
        variant='listing'
        title='Объявление'
        testID={APP_HEADER_LISTING_DETAIL_TEST_IDS.root}
        canGoBack
        onPressBack={() => undefined}
        rightActions={[
          {
            key: 'share',
            testID: APP_HEADER_LISTING_DETAIL_TEST_IDS.actionShare,
            accessibilityLabel: 'Поделиться',
            icon: { ios: 'square.and.arrow.up', android: 'share', web: 'share' } as const,
            onPress: onShare,
          },
          {
            key: 'favorite',
            testID: APP_HEADER_LISTING_DETAIL_TEST_IDS.actionFavorite,
            accessibilityLabel: 'В избранное',
            icon: { ios: 'heart', android: 'favorite_border', web: 'favorite_border' } as const,
            onPress: onFavorite,
          },
        ]}
      />
    );

    expect(screen.getByText('Объявление')).toBeTruthy();
    expect(screen.getByTestId(APP_HEADER_LISTING_DETAIL_TEST_IDS.root)).toBeTruthy();

    fireEvent.press(screen.getByTestId(APP_HEADER_LISTING_DETAIL_TEST_IDS.actionShare));
    expect(onShare).toHaveBeenCalledTimes(1);

    fireEvent.press(screen.getByTestId(APP_HEADER_LISTING_DETAIL_TEST_IDS.actionFavorite));
    expect(onFavorite).toHaveBeenCalledTimes(1);
  });

  it('listing: shell paddingTop follows insets unless withoutInsets', () => {
    mockInsets.top = 44;
    const { rerender } = renderHeader(
      <AppHeader
        variant='listing'
        title='Объявление'
        canGoBack
        onPressBack={() => undefined}
        testID='hdr-padding'
      />
    );

    expect(screen.getByTestId('hdr-padding')).toHaveStyle({ paddingTop: 44 });

    rerender(
      <SafeAreaProvider>
        <NavigationContainer>
          <AppRestyleProvider forcedScheme='light'>
            <LinguiProvider>
              <AppHeader
                variant='listing'
                title='Объявление'
                canGoBack
                onPressBack={() => undefined}
                withoutInsets
                testID='hdr-padding'
              />
            </LinguiProvider>
          </AppRestyleProvider>
        </NavigationContainer>
      </SafeAreaProvider>
    );

    expect(screen.getByTestId('hdr-padding')).toHaveStyle({ paddingTop: 0 });
  });

  it('dark variant: renders with back', () => {
    renderHeader(
      <AppHeader variant='dark' title='Кабинет' canGoBack onPressBack={() => undefined} testID='hdr-dark' />
    );

    expect(screen.getByText('Кабинет')).toBeTruthy();
    expect(screen.getByTestId('hdr-dark')).toBeTruthy();
  });

  it('listing: shows description under title when provided', () => {
    renderHeader(
      <AppHeader
        variant='listing'
        title='Продвижение'
        description='Активна до 12.04'
        canGoBack
        onPressBack={() => undefined}
      />
    );

    expect(screen.getByText('Продвижение')).toBeTruthy();
    expect(screen.getByText('Активна до 12.04')).toBeTruthy();
  });
});
