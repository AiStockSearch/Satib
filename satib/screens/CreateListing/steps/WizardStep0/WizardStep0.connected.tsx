import React from 'react';

import { CreateListingStepShell } from '../../flow/CreateListingStepShell';
import { useCreateListingWizardVm } from '../../flow/CreateListingWizardVmContext';
import { WizardStep0Screen } from './WizardStep0.screen';

export function WizardStep0Connected() {
  const { viewProps } = useCreateListingWizardVm();
  return (
    <CreateListingStepShell stepIndex={0}>
      <WizardStep0Screen {...viewProps.stepProps.step0} />
    </CreateListingStepShell>
  );
}

