import { StyleSheet } from 'react-native';

import { colors as colorConstants } from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';
  
export function createDescriptionWizardStyles() {
  return StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: s(16),
      paddingTop: vs(12),
      backgroundColor: colorConstants.mainColor.background,
    },
    
    helperRow: {
      marginTop: vs(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    helperText: {
      fontSize: ms(12),
      lineHeight: ms(14),
      color: colorConstants.dangerPrimary.text,
    },
    counterText: {
      fontSize: ms(12),
      lineHeight: ms(14),
      color: colorConstants.footerLink.text,
    },
  });
}
