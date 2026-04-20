import { StyleSheet } from 'react-native';

import { colors as colorsConstants } from '@/constants/Colors';
import { s, vs } from '@/utils/scale';

export function createAdvertisementSortModalStyles() {
  return StyleSheet.create({
    card: {
      paddingHorizontal: s(20),
      paddingBottom: vs(24),
      paddingTop: vs(8),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
      minHeight: vs(32),
      borderRadius: 10,
      justifyContent: 'flex-start',
      paddingHorizontal: s(12),
      width: '100%',
    },
    rowSelected: {
      backgroundColor: colorsConstants.footerLink.background,
    },
    icon: {
      width: s(18),
      height: s(18),
      alignItems: 'center',
      justifyContent: 'center',
    },
    labelCol: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
    },
    rowLabel: {
      color: colorsConstants.mainColor.text,
      fontSize: s(14),
      fontWeight: '600',
    },
  });
}

