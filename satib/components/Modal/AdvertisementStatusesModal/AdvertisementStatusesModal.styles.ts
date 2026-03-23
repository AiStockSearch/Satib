import { StyleSheet } from 'react-native';
import { ms, vs } from '@/utils/scale';

export const advertisementStatusesModalStyles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: ms(16),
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
