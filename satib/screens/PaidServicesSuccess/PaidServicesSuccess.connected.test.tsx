/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { APP_ROUTER } from '@/constants/ROUTER';

import { PaidServicesSuccessScreen } from './PaidServicesSuccess.connected';

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
const mockCanGoBack = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: mockGoBack,
    canGoBack: mockCanGoBack,
  }),
  useFocusEffect: (callback: () => void | (() => void)) => {
    callback();
  },
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 34, left: 0, right: 0 }),
}));

jest.mock('@shopify/restyle', () => {
  const actual = jest.requireActual('@shopify/restyle');
  return {
    ...actual,
    useTheme: () => ({
      colors: {
        settingsScreenCanvas: '#f5f5f5',
        foregroundRegular: '#111',
        foregroundSubdued: '#666',
      },
    }),
  };
});

describe('PaidServicesSuccess.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCanGoBack.mockReturnValue(true);
  });

  it('navigates to Profile when user taps В профиль', () => {
    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesSuccessScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('paid-services-success-profile'));
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Profile);
  });

  it('navigates to Home feed when user taps На главную', () => {
    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesSuccessScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('paid-services-success-home'));
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  });

  it('goBack when header back pressed', () => {
    const { getByLabelText } = render(
      <LinguiProvider>
        <PaidServicesSuccessScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByLabelText('Назад'));
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });
});
