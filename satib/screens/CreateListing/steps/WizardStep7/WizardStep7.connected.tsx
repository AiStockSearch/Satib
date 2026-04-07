import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep7Screen } from './WizardStep7Screen';

export function WizardStep7Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={7}>
      <WizardStep7Screen {...viewProps.stepProps.step7} />
    </CreateListingStepShell>
  );
}

