import React from 'react';
import type { ContactsWizardProps } from '../../components/ContactsWizard/types';
import { ContactsWizard } from '../../components/ContactsWizard/connected';

export function WizardStep6Screen(props: ContactsWizardProps) {
  return <ContactsWizard {...props} />;
}

