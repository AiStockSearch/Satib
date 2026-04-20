import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import { colors as colorsConstants } from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

export function useCustomStyle() {
  return useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: colorsConstants.mainColor.background },
        termsLink: {
          marginTop: vs(4),
          marginBottom: vs(16),
          alignSelf: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          gap: s(3),
        },
        termsLinkText: {
          color: colorsConstants.external.text,
          fontSize: ms(13),
          lineHeight: vs(16),
        },
        scrollPad: {
          paddingHorizontal: s(16),
          paddingBottom: vs(24),
        },
      }),
    []
  );
}
