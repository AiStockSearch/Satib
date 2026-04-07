import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';

import type { AppRestyleTheme } from '@/theme';
import { createContactsWizardStyles } from './styles';
import { ContactsWizardView } from './screen';
import type { ContactsWizardProps } from './types';

export const ContactsWizard = memo(function ContactsWizard(props: ContactsWizardProps) {
  const theme = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      createContactsWizardStyles({
        backgroundCanvas: theme.colors.backgroundSubdued,
        surface: theme.colors.backgroundSurface,
      }),
    [theme.colors.backgroundSubdued, theme.colors.backgroundSurface],
  );

  return <ContactsWizardView {...props} styles={styles} />;
});

