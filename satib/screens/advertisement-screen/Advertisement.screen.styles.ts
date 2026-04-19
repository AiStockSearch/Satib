import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';

export const advertisementScreenStyles = StyleSheet.create({
  screen: { flex: 1 },
  listContent: {
    flexGrow:1,
    paddingHorizontal: 0,
    paddingBottom: vs(24),
  },
  footerText: {
    marginTop: vs(14),
    paddingHorizontal: s(16),
  },
  listFooterWrap: {
    paddingBottom: vs(64),
  },
});

export type AdvertisementScreenLayoutStyles = typeof advertisementScreenStyles;
