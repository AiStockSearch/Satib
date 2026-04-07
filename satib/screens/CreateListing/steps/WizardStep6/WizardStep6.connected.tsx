import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep6Screen } from './WizardStep6.screen';

export function WizardStep6Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={6}>
      <WizardStep6Screen {...viewProps.stepProps.step6} />
    </CreateListingStepShell>
  );
}

