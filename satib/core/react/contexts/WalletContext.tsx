import React, { createContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import type { PaymentsTopUpCurrencyDto } from '@/api/payments';
import { invalidateUserBalanceQueries, mapBalanceDtoToWalletDisplay, useUserMeBalanceQuery } from '@/api/users';
import { useAuth } from '@/navigation/auth/AuthContext';

export type WalletTopUpMethodId = 'wallet' | 'paynet' | 'click' | 'payme';
export type WalletPaymentMethodId = 'wallet' | WalletTopUpMethodId;

type WalletActions = {
  setTopUpAmountFromInput: (value: string) => void;
  setTopUpAmount: (value: number) => void;
  setSelectedMethodId: (methodId: WalletTopUpMethodId) => void;
  setTopUpCurrency: (currency: PaymentsTopUpCurrencyDto) => void;
  applyTopUpPayment: (payload: { methodId: string | null; payAmount: number }) => void;
  applyPromotionPayment: (payload: { methodId: string | null; payAmount: number; bonusEnabled: boolean }) => void;
  refreshServerBalances: () => void;
};

export type WalletContextValue = {
  walletBalance: number;
  bonusBalance: number;
  topUpAmount: number;
  topUpCurrency: PaymentsTopUpCurrencyDto;
  selectedMethodId: WalletTopUpMethodId;
  estimatedTopUpBonus: number;
  isBalanceError: boolean;
  isBalancePending: boolean;
  actions: WalletActions;
};

const DEFAULT_WALLET_BALANCE = 120_000;
const DEFAULT_BONUS_BALANCE = 350;
const DEFAULT_TOP_UP_AMOUNT = 3_000;
const DEFAULT_METHOD_ID: WalletTopUpMethodId = 'payme';
const DEFAULT_TOP_UP_CURRENCY: PaymentsTopUpCurrencyDto = 'UZS';
const TOP_UP_BONUS_MULTIPLIER = 0.1;

function normalizePositiveInt(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

function parseAmountFromInput(value: string): number {
  const digits = value.replace(/[^\d]/g, '');
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

const fallbackValue: WalletContextValue = {
  walletBalance: DEFAULT_WALLET_BALANCE,
  bonusBalance: DEFAULT_BONUS_BALANCE,
  topUpAmount: DEFAULT_TOP_UP_AMOUNT,
  topUpCurrency: DEFAULT_TOP_UP_CURRENCY,
  selectedMethodId: DEFAULT_METHOD_ID,
  estimatedTopUpBonus: Math.floor(DEFAULT_TOP_UP_AMOUNT * TOP_UP_BONUS_MULTIPLIER),
  isBalanceError: false,
  isBalancePending: false,
  actions: {
    setTopUpAmountFromInput: () => undefined,
    setTopUpAmount: () => undefined,
    setSelectedMethodId: () => undefined,
    setTopUpCurrency: () => undefined,
    applyTopUpPayment: () => undefined,
    applyPromotionPayment: () => undefined,
    refreshServerBalances: () => undefined,
  },
};

const WalletContext = createContext<WalletContextValue>(fallbackValue);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const { isSignedIn } = useAuth();
  const queryClient = useQueryClient();
  const balanceQuery = useUserMeBalanceQuery({ select: 'all' }, { enabled: isSignedIn });

  const [topUpAmount, setTopUpAmountState] = useState<number>(DEFAULT_TOP_UP_AMOUNT);
  const [topUpCurrency, setTopUpCurrencyState] = useState<PaymentsTopUpCurrencyDto>(DEFAULT_TOP_UP_CURRENCY);
  const [selectedMethodId, setSelectedMethodId] = useState<WalletTopUpMethodId>(DEFAULT_METHOD_ID);

  const { walletBalance, bonusBalance } = useMemo(() => {
    if (!isSignedIn) {
      return { walletBalance: DEFAULT_WALLET_BALANCE, bonusBalance: DEFAULT_BONUS_BALANCE };
    }
    return mapBalanceDtoToWalletDisplay(balanceQuery.data);
  }, [balanceQuery.data, isSignedIn]);

  const isBalanceError = Boolean(isSignedIn && balanceQuery.isError);
  const isBalancePending = Boolean(isSignedIn && balanceQuery.isPending);

  const actions: WalletActions = useMemo(
    () => ({
      setTopUpAmountFromInput: (value: string) => {
        setTopUpAmountState(parseAmountFromInput(value));
      },
      setTopUpAmount: (value: number) => {
        setTopUpAmountState(normalizePositiveInt(value));
      },
      setSelectedMethodId,
      setTopUpCurrency: setTopUpCurrencyState,
      applyTopUpPayment: () => {
        if (!isSignedIn) return;
      },
      applyPromotionPayment: () => {
        if (!isSignedIn) return;
        void invalidateUserBalanceQueries(queryClient);
      },
      refreshServerBalances: () => {
        void invalidateUserBalanceQueries(queryClient);
      },
    }),
    [isSignedIn, queryClient]
  );

  const value: WalletContextValue = useMemo(
    () => ({
      walletBalance,
      bonusBalance,
      topUpAmount,
      topUpCurrency,
      selectedMethodId,
      estimatedTopUpBonus: Math.floor(topUpAmount * TOP_UP_BONUS_MULTIPLIER),
      isBalanceError,
      isBalancePending,
      actions,
    }),
    [
      actions,
      bonusBalance,
      isBalanceError,
      isBalancePending,
      selectedMethodId,
      topUpAmount,
      topUpCurrency,
      walletBalance,
    ]
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet(): WalletContextValue {
  return React.useContext(WalletContext);
}
