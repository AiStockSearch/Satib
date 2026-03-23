import { StyleSheet } from 'react-native';
import { ms, vs } from '@/utils/scale';

export const reviewActionsModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  list: {
    marginTop: vs(8),
    gap: vs(8),
  },
  row: {
    borderRadius: ms(8),
    overflow: 'hidden',
  },
});
