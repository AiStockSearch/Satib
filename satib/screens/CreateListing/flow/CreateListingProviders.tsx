import React from 'react';

import {
  createInitialListingWizardState,
  ListingWizardProvider,
  type ListingWizardState,
} from '@/features/listing-wizard';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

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
  const settings = useSatibRuntimeSettings();
  const effectiveInitialWizardState =
    initialWizardState ?? createInitialListingWizardState(settings.market);

  return (
    <CreateListingFlowProvider flowMode={flowMode} sourceAdId={sourceAdId}>
      <ListingWizardProvider initialState={effectiveInitialWizardState}>
        <CreateListingWizardVmProvider>{children}</CreateListingWizardVmProvider>
      </ListingWizardProvider>
    </CreateListingFlowProvider>
  );
}

