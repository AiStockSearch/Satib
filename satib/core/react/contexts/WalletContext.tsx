import React, { createContext, useMemo, useState } from 'react';

export type WalletTopUpMethodId = 'paynet' | 'click' | 'payme';
export type WalletPaymentMethodId = 'wallet' | WalletTopUpMethodId;

type WalletActions = {
  setTopUpAmountFromInput: (value: string) => void;
  setTopUpAmount: (value: number) => void;
  setSelectedMethodId: (methodId: WalletTopUpMethodId) => void;
  applyTopUpPayment: (payload: { methodId: string | null; payAmount: number }) => void;
  applyPromotionPayment: (payload: { methodId: string | null; payAmount: number; bonusEnabled: boolean }) => void;
};

export type WalletContextValue = {
  walletBalance: number;
  bonusBalance: number;
  topUpAmount: number;
  selectedMethodId: WalletTopUpMethodId;
  estimatedTopUpBonus: number;
  actions: WalletActions;
};

const DEFAULT_WALLET_BALANCE = 120_000;
const DEFAULT_BONUS_BALANCE = 350;
const DEFAULT_TOP_UP_AMOUNT = 3_000;
const DEFAULT_METHOD_ID: WalletTopUpMethodId = 'paynet';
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
  selectedMethodId: DEFAULT_METHOD_ID,
  estimatedTopUpBonus: Math.floor(DEFAULT_TOP_UP_AMOUNT * TOP_UP_BONUS_MULTIPLIER),
  actions: {
    setTopUpAmountFromInput: () => undefined,
    setTopUpAmount: () => undefined,
    setSelectedMethodId: () => undefined,
  },
};

const WalletContext = createContext<WalletContextValue>(fallbackValue);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [walletBalance, setWalletBalance] = useState<number>(DEFAULT_WALLET_BALANCE);
  const [bonusBalance, setBonusBalance] = useState<number>(DEFAULT_BONUS_BALANCE);
  const [topUpAmount, setTopUpAmountState] = useState<number>(DEFAULT_TOP_UP_AMOUNT);
  const [selectedMethodId, setSelectedMethodId] = useState<WalletTopUpMethodId>(DEFAULT_METHOD_ID);

  const actions: WalletActions = useMemo(
    () => ({
      setTopUpAmountFromInput: (value: string) => {
        setTopUpAmountState(parseAmountFromInput(value));
      },
      setTopUpAmount: (value: number) => {
        setTopUpAmountState(normalizePositiveInt(value));
      },
      setSelectedMethodId,
      applyTopUpPayment: ({ methodId, payAmount }) => {
        const amount = normalizePositiveInt(payAmount);
        if (amount <= 0) return;
        // Пополнение кошелька поддерживаем только внешними методами.
        if (methodId === 'wallet') return;
        setWalletBalance((prev) => prev + amount);
        setBonusBalance((prev) => prev + Math.floor(amount * TOP_UP_BONUS_MULTIPLIER));
      },
      applyPromotionPayment: ({ methodId, payAmount, bonusEnabled }) => {
        const amount = normalizePositiveInt(payAmount);
        if (amount <= 0) return;
        // Внешние методы не списывают локальный баланс кошелька.
        if (methodId !== 'wallet') return;

        if (!bonusEnabled) {
          setWalletBalance((prev) => Math.max(0, prev - amount));
          return;
        }

        setBonusBalance((prevBonus) => {
          const usedBonus = Math.min(prevBonus, amount);
          const rest = amount - usedBonus;
          if (rest > 0) {
            setWalletBalance((prevWallet) => Math.max(0, prevWallet - rest));
          }
          return prevBonus - usedBonus;
        });
      },
    }),
    []
  );

  const value: WalletContextValue = useMemo(
    () => ({
      walletBalance,
      bonusBalance,
      topUpAmount,
      selectedMethodId,
      estimatedTopUpBonus: Math.floor(topUpAmount * TOP_UP_BONUS_MULTIPLIER),
      actions,
    }),
    [actions, bonusBalance, selectedMethodId, topUpAmount, walletBalance]
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet(): WalletContextValue {
  return React.useContext(WalletContext);
}
