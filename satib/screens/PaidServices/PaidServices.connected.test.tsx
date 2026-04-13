/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PaidServicesScreen } from './PaidServices.connected';

let capturedProps: import('./PaidServices.types').PaidServicesViewProps | undefined;

jest.mock('./PaidServices.screen', () => ({
  PaidServicesView: (props: import('./PaidServices.types').PaidServicesViewProps) => {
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
      },
    }),
  };
});

jest.mock('@/components/Molecules/BriefHintToast/briefHintToast', () => ({
  showBriefHintToast: jest.fn(),
}));

describe('PaidServices.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized title and eight package rows by default', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    expect(capturedProps?.title).toBe('Платные услуги');
    expect(capturedProps?.rows).toHaveLength(8);
    expect(capturedProps?.rows[1]?.selected).toBe(true);
    expect(capturedProps?.paymentSheet.visible).toBe(false);
  });

  it('goBack when back pressed and canGoBack', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    capturedProps?.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('switches to promotion tab with three rows and default pro-7 selected', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    act(() => {
      capturedProps?.onChangeMainTab('promotion');
    });

    expect(capturedProps?.rows).toHaveLength(3);
    expect(capturedProps?.rows.filter((r) => r.selected).map((r) => r.id)).toEqual(['pro-7']);
    expect(capturedProps?.promoBannerMessage).toBeNull();
    expect(capturedProps?.sectionTitle).toBe('Приобрести продвижение');
  });

  it('opens payment sheet after terms accepted and proceed', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    act(() => {
      capturedProps?.onToggleTerms();
    });
    expect(capturedProps?.termsAccepted).toBe(true);
    expect(capturedProps?.proceedDisabled).toBe(false);

    act(() => {
      capturedProps?.onPressProceed();
    });
    expect(capturedProps?.paymentSheet.visible).toBe(true);
  });

  it('navigates to success after mock pay', async () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <PaidServicesScreen />
      </LinguiProvider>,
    );

    act(() => {
      capturedProps?.onToggleTerms();
      capturedProps?.onPressProceed();
    });

    await act(async () => {
      await capturedProps?.paymentSheet.onPay();
    });

    expect(mockNavigate).toHaveBeenCalledWith('PaidServicesSuccess');
  });
});
