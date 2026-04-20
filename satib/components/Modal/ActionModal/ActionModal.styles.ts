import { StyleSheet } from 'react-native';

import { colors as colorsConstants } from '@/constants/Colors';
import { ms, vs } from '@/utils/scale';

export function createActionModalStyles() {
  return StyleSheet.create({
    card: {
      gap: ms(10),
      borderRadius: ms(16),
      width: '100%',
    },
    title: {
      textAlign: 'left',
      fontSize: ms(18),
      fontWeight: 'bold',
      color: colorsConstants.mainColor.text,
    },
    description: {
      textAlign: 'left',
      color: colorsConstants.mainColor.text,
      fontSize: ms(14),
      lineHeight: ms(16),
      marginBottom: vs(14),
    },
  });
}
