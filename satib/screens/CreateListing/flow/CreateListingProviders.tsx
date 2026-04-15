import React from 'react';

import { ListingWizardProvider, type ListingWizardState } from '@/features/listing-wizard';

import { CreateListingFlowProvider, type CreateListingFlowMode } from './CreateListingFlowProvider';
import { CreateListingWizardVmProvider } from './CreateListingWizardVmContext';

export type CreateListingProviderProps = {
  /** Только для тестов / replay; в проде не передавать. */
  initialWizardState?: ListingWizardState;
  flowMode?: CreateListingFlowMode;
  sourceAdId?: string | null;
};

export function CreateListingProviders({
  children,
  initialWizardState,
  flowMode,
  sourceAdId,
}: {
  children: React.ReactNode;
} & CreateListingProviderProps) {
  return (
    <CreateListingFlowProvider flowMode={flowMode} sourceAdId={sourceAdId}>
      <ListingWizardProvider initialState={initialWizardState}>
        <CreateListingWizardVmProvider>{children}</CreateListingWizardVmProvider>
      </ListingWizardProvider>
    </CreateListingFlowProvider>
  );
}

