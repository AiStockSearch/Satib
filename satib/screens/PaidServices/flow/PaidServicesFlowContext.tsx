import React, { createContext, useContext, useMemo, useReducer } from 'react';

import { createInitialPaidServicesFlowState } from './paidServicesFlowInitialState';
import { paidServicesFlowReducer } from './paidServicesFlowReducer';
import type { PaidServicesFlowAction, PaidServicesFlowState } from './paidServicesFlowTypes';

type PaidServicesFlowContextValue = {
  state: PaidServicesFlowState;
  dispatch: React.Dispatch<PaidServicesFlowAction>;
};

const PaidServicesFlowContext = createContext<PaidServicesFlowContextValue | null>(null);

export function PaidServicesFlowProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(
    paidServicesFlowReducer,
    undefined,
    createInitialPaidServicesFlowState,
  );
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <PaidServicesFlowContext.Provider value={value}>{children}</PaidServicesFlowContext.Provider>;
}

export function usePaidServicesFlow(): PaidServicesFlowContextValue {
  const ctx = useContext(PaidServicesFlowContext);
  if (!ctx) {
    throw new Error('usePaidServicesFlow must be used within PaidServicesFlowProvider');
  }
  return ctx;
}
