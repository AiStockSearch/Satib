import React from 'react';

import type { CatalogSelectWizardProps } from '../../components/CatalogSelectWizardView/types';
import { CatalogSelectWizard } from '../../components/CatalogSelectWizardView';

export function WizardStep0Screen(props: CatalogSelectWizardProps) {
  return <CatalogSelectWizard {...props} />;
}

