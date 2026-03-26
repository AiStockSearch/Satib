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

jest.mock('@react-navigation/native', () => ({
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

function TestProviders({ children }: { children: React.ReactNode }) {
  const client = useMemo(() => createAppQueryClient(), []);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

jest.mock('@/core/react/contexts/WalletContext', () => ({
  useWallet: () => ({
    walletBalance: 120000,
    bonusBalance: 5400,
    topUpAmount: 3000,
    selectedMethodId: 'paynet',
    estimatedTopUpBonus: 150,
    isBalanceError: false,
    isBalancePending: false,
    actions: {
      setTopUpAmountFromInput: mockSetTopUpAmountFromInput,
      setTopUpAmount: mockSetTopUpAmount,
      setSelectedMethodId: mockSetSelectedMethodId,
      applyTopUpPayment: mockApplyTopUpPayment,
      applyPromotionPayment: jest.fn(),
      refreshServerBalances: jest.fn(),
    },
  }),
}));

describe('MyWallet.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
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
        methodId: 'click',
        bonusEnabled: true,
        payAmount: 3000,
      });
    });

    expect(mockApplyTopUpPayment).toHaveBeenCalledWith({
      methodId: 'click',
      bonusEnabled: true,
      payAmount: 3000,
    });
    expect(mockHidePaymentModal).toHaveBeenCalledTimes(1);
  });
});
