import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const homeOfferPricePillStyles = StyleSheet.create({
  pill: {
    borderRadius: s(6),
    overflow: 'hidden',
  },
  pillHighlighted: {
    paddingHorizontal: s(6),
    paddingVertical: vs(4),
  },
  pillPlain: {
    paddingHorizontal: s(0),
    paddingVertical: vs(4),
  },
  text: {
    fontSize: ms(14),
    lineHeight: vs(14),
    letterSpacing: -0.6,
  },
});

