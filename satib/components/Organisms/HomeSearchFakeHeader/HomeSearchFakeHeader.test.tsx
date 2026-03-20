import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { HomeSearchFakeHeader } from './HomeSearchFakeHeader';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

function renderHeader(props: React.ComponentProps<typeof HomeSearchFakeHeader>) {
  return render(
    <LinguiProvider>
      <HomeSearchFakeHeader {...props} />
    </LinguiProvider>
  );
}

describe('HomeSearchFakeHeader', () => {
  it('renders title and actions', () => {
    const { getByText, getByTestId } = renderHeader({
      title: 'Заголовок экрана',
      onPressMenu: () => undefined,
      onPressNotifications: () => undefined,
    });

    expect(getByTestId('home-search-fake-header')).toBeTruthy();
    expect(getByText('Заголовок экрана')).toBeTruthy();
    expect(getByTestId('home-search-fake')).toBeTruthy();
    expect(getByTestId('home-menu-button')).toBeTruthy();
    expect(getByTestId('home-notifications-button')).toBeTruthy();
  });

  it('fires callbacks', () => {
    const onPressSearch = jest.fn();
    const onPressMenu = jest.fn();
    const onPressNotifications = jest.fn();

    const { getByTestId } = renderHeader({
      title: 'T',
      searchPlaceholder: 'Кастом',
      onPressSearch,
      onPressMenu,
      onPressNotifications,
    });

    fireEvent.press(getByTestId('home-search-fake'));
    fireEvent.press(getByTestId('home-menu-button'));
    fireEvent.press(getByTestId('home-notifications-button'));

    expect(onPressSearch).toHaveBeenCalledTimes(1);
    expect(onPressMenu).toHaveBeenCalledTimes(1);
    expect(onPressNotifications).toHaveBeenCalledTimes(1);
  });
});
