import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep2Screen } from './WizardStep2.screen';

export function WizardStep2Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={2}>
      <WizardStep2Screen {...viewProps.stepProps.step2} />
    </CreateListingStepShell>
  );
}

