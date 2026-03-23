/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import AdvertisementScreen from './Advertisement.connected';

let capturedProps: any;

jest.mock('@/screens/advertisement-screen/Advertisement.screen', () => ({
  AdvertisementScreenView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

describe('Advertisement.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized header, filter label and mock items', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    expect(capturedProps.headerTitle).toBe('Мои объявления');
    expect(capturedProps.filterLabel).toBe('Сортировать по: Новые');
    expect(capturedProps.items).toHaveLength(10);
    expect(capturedProps.items[0].id).toBe('ad-45');
    expect(capturedProps.listHasMore).toBe(true);
    expect(capturedProps.listRef).toBeDefined();
    expect(typeof capturedProps.onListLoadMore).toBe('function');
    expect(capturedProps.cartCount).toBe(5);
  });

  it('updates sort key and filter label after selecting sorting option', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    expect(capturedProps.filterLabel).toBe('Сортировать по: Новые');
    expect(capturedProps.items[0].id).toBe('ad-45');

    act(() => {
      capturedProps.onSelectSorting('old');
    });

    expect(capturedProps.filterLabel).toBe('Сортировать по: Старые');
    expect(capturedProps.items[0].id).toBe('ad-1');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigates to Profile when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });
});
