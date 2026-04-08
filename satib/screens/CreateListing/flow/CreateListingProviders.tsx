import React from 'react';

import type { ListingWizardState } from '@/features/listing-wizard';

import { CreateListingFlowProvider, type CreateListingFlowMode } from './CreateListingFlowProvider';
import { CreateListingWizardVmProvider } from './CreateListingWizardVmContext';

export function CreateListingProviders({
  children,
  initialWizardState,
  flowMode,
  sourceAdId,
}: {
  children: React.ReactNode;
  /** Только для тестов / replay; в проде не передавать. */
  initialWizardState?: ListingWizardState;
  flowMode?: CreateListingFlowMode;
  sourceAdId?: string | null;
}) {
  return (
    <CreateListingFlowProvider initialWizardState={initialWizardState} flowMode={flowMode} sourceAdId={sourceAdId}>
      <CreateListingWizardVmProvider>{children}</CreateListingWizardVmProvider>
    </CreateListingFlowProvider>
  );
}

