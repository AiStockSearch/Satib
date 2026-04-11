import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';

import type { AppRestyleTheme } from '@/theme';
import { createContactsWizardStyles } from './styles';
import { ContactsWizardView } from './screen';
import type { ContactsWizardProps } from './types';

export function ContactsWizard(props: ContactsWizardProps) {
  const theme = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      createContactsWizardStyles({
        backgroundCanvas: theme.colors.listingWizardStep0Canvas,
      }),
    [theme.colors.listingWizardStep0Canvas],
  );

  return <ContactsWizardView {...props} styles={styles} />;
}

