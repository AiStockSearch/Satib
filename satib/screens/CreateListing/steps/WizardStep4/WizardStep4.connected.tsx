import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep4Screen } from './WizardStep4.screen';

export function WizardStep4Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={4}>
      <WizardStep4Screen {...viewProps.stepProps.step4} />
    </CreateListingStepShell>
  );
}

