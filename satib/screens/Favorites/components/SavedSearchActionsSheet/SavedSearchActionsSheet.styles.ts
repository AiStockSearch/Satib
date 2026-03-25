import { StyleSheet } from 'react-native';

import { ms, vs } from '@/utils/scale';

export const savedSearchActionsSheetStyles = StyleSheet.create({
  card: {
    gap: ms(10),
    borderRadius: ms(16),
    width: '100%',
  },
  title: {
    textAlign: 'left',
    fontSize: ms(18),
    fontWeight: 'bold',
  },
  description: {
    textAlign: 'left',
    color: '#949DA5',
    fontSize: ms(14),
    lineHeight: ms(20),
    marginBottom: vs(4),
  },
});
