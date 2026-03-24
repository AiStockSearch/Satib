/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';
import { Linking } from 'react-native';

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

jest.mock('@/core/react/contexts/WalletContext', () => ({
  useWallet: () => ({
    walletBalance: 120000,
    bonusBalance: 5400,
    topUpAmount: 3000,
    selectedMethodId: 'paynet',
    estimatedTopUpBonus: 150,
    actions: {
      setTopUpAmountFromInput: mockSetTopUpAmountFromInput,
      setTopUpAmount: mockSetTopUpAmount,
      setSelectedMethodId: mockSetSelectedMethodId,
      applyTopUpPayment: mockApplyTopUpPayment,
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
    jest.spyOn(Linking, 'openURL').mockResolvedValue();
  });

  it('opens payment modal from top-up action', () => {
    render(
      <LinguiProvider>
        <MyWalletScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedViewProps.onPressTopUp();
    });

    expect(mockShowPaymentModal).toHaveBeenCalledTimes(1);
  });

  it('submits payment payload and closes modal', async () => {
    render(
      <LinguiProvider>
        <MyWalletScreen />
      </LinguiProvider>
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
