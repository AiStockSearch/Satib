import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep1Screen } from './WizardStep1.screen';

export function WizardStep1Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={1}>
      <WizardStep1Screen {...viewProps.stepProps.step1} />
    </CreateListingStepShell>
  );
}

