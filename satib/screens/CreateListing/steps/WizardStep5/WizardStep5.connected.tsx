import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep5Screen } from './WizardStep5.screen';

export function WizardStep5Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={5}>
      <WizardStep5Screen {...viewProps.stepProps.step5} />
    </CreateListingStepShell>
  );
}

