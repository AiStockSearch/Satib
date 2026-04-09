import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';

export function createContactsWizardStyles(params: { backgroundCanvas: string }) {
  return StyleSheet.create({
    root: {
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      paddingBottom: vs(16),
      backgroundColor: params.backgroundCanvas,
      flexGrow: 1,
    },
    fields: {
      gap: vs(12),
      width: '100%',
    },
  });
}

export type ContactsWizardStyles = ReturnType<typeof createContactsWizardStyles>;

