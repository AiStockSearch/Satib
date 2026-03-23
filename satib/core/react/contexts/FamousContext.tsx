import React, { createContext, useMemo } from 'react';
import type { FamousState, PaymosItem } from '@/core/datastore/types';
import { famousMergePaymos, famousTogglePinnedPaymosId } from '@/core/datastore/actions';
import { useAppCore, useDataStoreSelector } from '@/core/react/AppCoreProvider';

type FamousActions = {
  mergePaymos: (paymos: PaymosItem[]) => void;
  togglePinnedPaymosId: (paymosId: string) => void;
};

export type FamousContextValue = {
  state: FamousState;
  actions: FamousActions;
};

export const FamousContext = createContext<FamousContextValue | null>(null);

export function FamousProvider({ children }: { children: React.ReactNode }) {
  const { dataStore } = useAppCore();
  const state = useDataStoreSelector((s) => s.famous);

  const actions: FamousActions = useMemo(
    () => ({
      mergePaymos: (paymos: PaymosItem[]) => dataStore.dispatch(famousMergePaymos(paymos)),
      togglePinnedPaymosId: (paymosId: string) =>
        dataStore.dispatch(famousTogglePinnedPaymosId(paymosId)),
    }),
    [dataStore]
  );

  const value: FamousContextValue = useMemo(
    () => ({
      state,
      actions,
    }),
    [state, actions]
  );

  return <FamousContext.Provider value={value}>{children}</FamousContext.Provider>;
}

export function useFamous(): FamousContextValue {
  const ctx = React.useContext(FamousContext);
  if (!ctx) throw new Error('FamousProvider is missing');
  return ctx;
}
