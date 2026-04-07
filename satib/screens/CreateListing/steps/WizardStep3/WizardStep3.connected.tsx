import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep3Screen } from './WizardStep3.screen';

export function WizardStep3Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={3}>
      <WizardStep3Screen {...viewProps.stepProps.step3} />
    </CreateListingStepShell>
  );
}

