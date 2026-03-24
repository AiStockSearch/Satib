import { StyleSheet } from 'react-native';

import { s, vs } from '@/utils/scale';

export const listingDetailsSharedStyles = StyleSheet.create({
  section: {
    backgroundColor: '#fff',
    paddingHorizontal: s(16),
    paddingVertical: vs(14),
  },
  linkText: { color: '#56B4EA', fontSize: 12 },
});
