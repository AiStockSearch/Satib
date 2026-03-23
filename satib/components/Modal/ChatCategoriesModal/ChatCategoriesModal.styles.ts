import { StyleSheet } from 'react-native';

import { ms, vs } from '@/utils/scale';

export const chatCategoriesModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  list: {
    gap: vs(8),
  },
  row: {
    minHeight: vs(38),
    borderRadius: ms(8),
    overflow: 'hidden',
  },
});
