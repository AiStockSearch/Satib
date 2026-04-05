import React, { createContext, useContext, useMemo, useReducer } from 'react';

import type { ListingWizardAction } from './listingWizardActions';
import { initialListingWizardState, listingWizardReducer } from './listingWizardReducer';
import type { ListingWizardState } from './listingWizardState';

export type ListingWizardContextValue = {
  state: ListingWizardState;
  dispatch: React.Dispatch<ListingWizardAction>;
};

const ListingWizardContext = createContext<ListingWizardContextValue | null>(null);

export function ListingWizardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(listingWizardReducer, initialListingWizardState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <ListingWizardContext.Provider value={value}>{children}</ListingWizardContext.Provider>;
}

export function useListingWizard(): ListingWizardContextValue {
  const ctx = useContext(ListingWizardContext);
  if (!ctx) {
    throw new Error('useListingWizard must be used within ListingWizardProvider');
  }
  return ctx;
}
