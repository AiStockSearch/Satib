import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export function createContactsWizardStyles(params: { backgroundCanvas: string; surface: string }) {
  return StyleSheet.create({
    root: {
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      paddingBottom: vs(16),
      backgroundColor: params.backgroundCanvas,
      flexGrow: 1,
    },
    tabsRow: {
      flexDirection: 'row',
      gap: s(10),
      width: '100%',
      marginBottom: vs(14),
    },
    fields: {
      gap: vs(12),
      width: '100%',
    },
    infoBlock: {
      width: '100%',
      borderRadius: ms(12),
      paddingHorizontal: s(14),
      paddingVertical: vs(12),
      backgroundColor: params.surface,
      marginTop: vs(10),
    },
    infoHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: s(12),
    },
    infoTextCol: {
      flex: 1,
      paddingRight: s(10),
    },
  });
}

