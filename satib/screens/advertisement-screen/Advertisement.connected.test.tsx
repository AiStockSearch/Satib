/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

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
    expect(capturedProps.filterLabel).toBe('Все объявления 2');
    expect(capturedProps.items).toHaveLength(10);
    expect(capturedProps.listHasMore).toBe(true);
    expect(capturedProps.listRef).toBeDefined();
    expect(typeof capturedProps.onListLoadMore).toBe('function');
    expect(capturedProps.cartCount).toBe(5);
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
