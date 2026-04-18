/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { APP_ROUTER } from '@/constants/ROUTER';
import { createInitialPaidServicesFlowState } from '@/screens/PaidServices/flow/paidServicesFlowInitialState';

import { PaidServicesSuccessScreen } from './PaidServicesSuccess.connected';

const mockNavigate = jest.fn();
const mockGoBack = jest.fn();
const mockCanGoBack = jest.fn();

const mockUsePaidServicesFlow = jest.fn(() => ({
  state: createInitialPaidServicesFlowState(),
  dispatch: jest.fn(),
}));

jest.mock('@/screens/PaidServices/flow/PaidServicesFlowContext', () => {
  const actual = jest.requireActual('@/screens/PaidServices/flow/PaidServicesFlowContext');
  return {
    ...actual,
    usePaidServicesFlow: () => mockUsePaidServicesFlow(),
  };
});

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
    mockUsePaidServicesFlow.mockReturnValue({
      state: createInitialPaidServicesFlowState(),
      dispatch: jest.fn(),
    });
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

  it('promotion_single primary opens Details when lastPromotedAdId is set', () => {
    const base = createInitialPaidServicesFlowState();
    mockUsePaidServicesFlow.mockReturnValue({
      state: {
        ...base,
        flowFlags: {
          ...base.flowFlags,
          lastPaidServicesSuccessVariant: 'promotion_single',
          lastPromotedAdId: 'ad-99',
        },
      },
      dispatch: jest.fn(),
    });

    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesSuccessScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('paid-services-success-promotion-single-primary'));
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Details, { itemId: 'ad-99' });
  });

  it('promotion_single primary opens Advertisement when lastPromotedAdId is missing', () => {
    const base = createInitialPaidServicesFlowState();
    mockUsePaidServicesFlow.mockReturnValue({
      state: {
        ...base,
        flowFlags: {
          ...base.flowFlags,
          lastPaidServicesSuccessVariant: 'promotion_single',
          lastPromotedAdId: null,
        },
      },
      dispatch: jest.fn(),
    });

    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesSuccessScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('paid-services-success-promotion-single-primary'));
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Advertisement);
  });

  it('promotion_package primary opens CreateListing', () => {
    const base = createInitialPaidServicesFlowState();
    mockUsePaidServicesFlow.mockReturnValue({
      state: {
        ...base,
        flowFlags: {
          ...base.flowFlags,
          lastPaidServicesSuccessVariant: 'promotion_package',
          lastPromotedAdId: null,
        },
      },
      dispatch: jest.fn(),
    });

    const { getByTestId } = render(
      <LinguiProvider>
        <PaidServicesSuccessScreen />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('paid-services-success-promotion-package-primary'));
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.CreateListing, {});
  });
});
