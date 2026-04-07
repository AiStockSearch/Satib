/**
 * React-обёртка над `listingWizardReducer`: один источник правды по черновику объявления
 * на всём флоу Create Listing. Оборачивает только дерево экранов/шагов, которым нужен draft.
 */
import React, { createContext, useContext, useMemo, useReducer } from 'react';

import type { ListingWizardAction } from './listingWizardActions';
import { initialListingWizardState, listingWizardReducer } from './listingWizardReducer';
import type { ListingWizardState } from './listingWizardState';

/** Значение контекста: снимок состояния и dispatch экшенов редьюсера мастера. */
export type ListingWizardContextValue = {
  state: ListingWizardState;
  dispatch: React.Dispatch<ListingWizardAction>;
};

const ListingWizardContext = createContext<ListingWizardContextValue | null>(null);

/**
 * Провайдер состояния мастера создания объявления. Ставится на entry-point флоу
 * (например `CreateListing.connected` / `CreateListingFlowProvider`).
 */
export function ListingWizardProvider({
  children,
  initialState,
}: {
  children: React.ReactNode;
  /** Для тестов / replay; в проде не передавать. */
  initialState?: ListingWizardState;
}) {
  const [state, dispatch] = useReducer(
    listingWizardReducer,
    initialState ?? initialListingWizardState,
  );
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <ListingWizardContext.Provider value={value}>{children}</ListingWizardContext.Provider>;
}

/** Доступ к state/dispatch мастера; только внутри дерева `ListingWizardProvider`. */
export function useListingWizard(): ListingWizardContextValue {
  const ctx = useContext(ListingWizardContext);
  if (!ctx) {
    throw new Error('useListingWizard must be used within ListingWizardProvider');
  }
  return ctx;
}
