import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const homeOfferPricePillStyles = StyleSheet.create({
  pill: {
    borderRadius: s(6),
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pillHighlighted: {
    paddingHorizontal: s(6),
    paddingVertical: vs(4),
    borderRadius: s(6),
  },
  pillPlain: {
    paddingHorizontal: s(0),
    paddingVertical: vs(4),
  },
  suffixText: {
    marginLeft: s(4),
  },
  text: {
    fontSize: ms(12),
    lineHeight: vs(12),
    letterSpacing: -0.6,
  },
});

