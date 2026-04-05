import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';

export const advertisementScreenStyles = StyleSheet.create({
  screen: { flex: 1 },
  listContent: {
    paddingHorizontal: s(16),
    paddingBottom: vs(24),
  },
  footerText: {
    marginTop: vs(14),
    paddingHorizontal: s(2),
  },
});

export type AdvertisementScreenLayoutStyles = typeof advertisementScreenStyles;
