/* eslint-disable lingui/no-unlocalized-strings */
import React, { useMemo } from 'react';
import { act, render } from '@testing-library/react-native';
import { QueryClientProvider } from '@tanstack/react-query';
import { Linking } from 'react-native';

import { createAppQueryClient } from '@/api/reactQuery/queryClient';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { MyWalletScreen } from './MyWallet.connected';

let capturedViewProps: any;
let capturedModalProps: any;

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

const mockShowPaymentModal = jest.fn();
const mockHidePaymentModal = jest.fn();
const mockApplyTopUpPayment = jest.fn();
const mockSetTopUpAmountFromInput = jest.fn();
const mockSetTopUpAmount = jest.fn();
const mockSetSelectedMethodId = jest.fn();
const mockSetTopUpCurrency = jest.fn();
const mockPaymentsTopUpMutateAsync = jest.fn(async () => ({ redirectUrl: 'https://pay.test/redirect', idempotencyKey: 'k' }));
const mockStartWaiting = jest.fn();
const mockFailFlow = jest.fn();
const mockOpenExternalUrls = jest.fn(async () => true);

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

jest.mock('@/screens/MyWallet/MyWallet.screen', () => ({
  MyWalletView: (props: any) => {
    capturedViewProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal/PaymentMethodModal', () => ({
  PaymentMethodModal: (props: any) => {
    capturedModalProps = props;
    return null;
  },
}));

jest.mock('@/components/Modal/ActionModal', () => ({
  ActionModal: () => null,
}));

jest.mock('@/components/Modal/StatusModal', () => ({
  StatusModal: () => null,
}));

jest.mock('@/wrapper/Modal/action.modal', () => ({
  useModalVisible: () => ({
    visible: false,
    show: mockShowPaymentModal,
    hide: mockHidePaymentModal,
  }),
}));

jest.mock('@/api/payments', () => ({
  ...jest.requireActual<typeof import('@/api/payments')>('@/api/payments'),
  usePaymentsTopUpMutation: () => ({
    mutateAsync: mockPaymentsTopUpMutateAsync,
  }),
}));

jest.mock('@/utils/idempotencyKey', () => ({
  generateIdempotencyKey: () => '00000000-0000-4000-8000-000000000000',
}));

jest.mock('@/hooks/useExternalBrowserFlow', () => ({
  useExternalBrowserFlow: () => ({
    startWaiting: mockStartWaiting,
    failFlow: mockFailFlow,
    openExternalUrls: mockOpenExternalUrls,
  }),
}));

function TestProviders({ children }: { children: React.ReactNode }) {
  const client = useMemo(() => createAppQueryClient(), []);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

jest.mock('@/core/react/contexts/WalletContext', () => ({
  useWallet: () => ({
    walletBalance: 120000,
    bonusBalance: 5400,
    topUpAmount: 3000,
    topUpCurrency: 'UZS',
    selectedMethodId: 'payme',
    isBalanceError: false,
    isBalancePending: false,
    actions: {
      setTopUpAmountFromInput: mockSetTopUpAmountFromInput,
      setTopUpAmount: mockSetTopUpAmount,
      setSelectedMethodId: mockSetSelectedMethodId,
      setTopUpCurrency: mockSetTopUpCurrency,
      applyTopUpPayment: mockApplyTopUpPayment,
      applyPromotionPayment: jest.fn(),
      refreshServerBalances: jest.fn(),
    },
  }),
}));

describe('MyWallet.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPaymentsTopUpMutateAsync.mockImplementation(async () => ({
      redirectUrl: 'https://pay.test/redirect',
      idempotencyKey: 'k',
    }));
    capturedViewProps = undefined;
    capturedModalProps = undefined;
    mockCanGoBack.mockReturnValue(true);
    jest.spyOn(Linking, 'canOpenURL').mockResolvedValue(true);
    jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined as unknown as void);
  });

  it('opens payment modal from top-up action', () => {
    render(
      <TestProviders>
        <LinguiProvider>
          <MyWalletScreen />
        </LinguiProvider>
      </TestProviders>
    );

    act(() => {
      capturedViewProps.onPressTopUp();
    });

    expect(mockShowPaymentModal).toHaveBeenCalledTimes(1);
  });

  it('submits payment payload and closes modal', async () => {
    render(
      <TestProviders>
        <LinguiProvider>
          <MyWalletScreen />
        </LinguiProvider>
      </TestProviders>
    );

    await act(async () => {
      await capturedModalProps.onSubmit({
        methodId: 'payme',
        bonusEnabled: true,
        payAmount: 3000,
      });
    });

    expect(mockApplyTopUpPayment).toHaveBeenCalledWith({
      methodId: 'payme',
      bonusEnabled: true,
      payAmount: 3000,
    });
    expect(mockHidePaymentModal).toHaveBeenCalledTimes(1);
    expect(mockPaymentsTopUpMutateAsync).toHaveBeenCalledWith({
      amount: 3000,
      method: 'PAYME',
      currency: 'UZS',
      idempotencyKey: '00000000-0000-4000-8000-000000000000',
    });
    expect(mockOpenExternalUrls).toHaveBeenCalledWith(['https://pay.test/redirect']);
  });

  it('ignores second concurrent modal submit while top-up is in flight', async () => {
    mockPaymentsTopUpMutateAsync.mockImplementation(
      () =>
        new Promise<{ redirectUrl: string; idempotencyKey: string }>((resolve) => {
          setTimeout(
            () => resolve({ redirectUrl: 'https://pay.test/redirect', idempotencyKey: 'k' }),
            80
          );
        })
    );

    render(
      <TestProviders>
        <LinguiProvider>
          <MyWalletScreen />
        </LinguiProvider>
      </TestProviders>
    );

    act(() => {
      void capturedModalProps.onSubmit({
        methodId: 'payme',
        bonusEnabled: true,
        payAmount: 3000,
      });
      void capturedModalProps.onSubmit({
        methodId: 'payme',
        bonusEnabled: true,
        payAmount: 3000,
      });
    });

    expect(mockPaymentsTopUpMutateAsync).toHaveBeenCalledTimes(1);

    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
  });

  it('maps wallet method to INTERNAL in top-up request', async () => {
    render(
      <TestProviders>
        <LinguiProvider>
          <MyWalletScreen />
        </LinguiProvider>
      </TestProviders>
    );

    await act(async () => {
      await capturedModalProps.onSubmit({
        methodId: 'wallet',
        bonusEnabled: true,
        payAmount: 5000,
      });
    });

    expect(mockPaymentsTopUpMutateAsync).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: 5000,
        method: 'INTERNAL',
        currency: 'UZS',
      })
    );
  });
});
