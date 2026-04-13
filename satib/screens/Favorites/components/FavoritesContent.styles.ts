import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const favoritesContentStyles = StyleSheet.create({
  screen: { flex: 1 },
  homeLikeGridContent: {
    paddingBottom: vs(0),
    gap: 0,
    paddingHorizontal: s(12),
  },
  homeLikeGridColumn: {
    justifyContent: 'space-between',
  },
  savedContent: {
    paddingHorizontal: s(12),
    paddingTop: vs(6),
    paddingBottom: vs(0),
  },
  clearButton: {
    marginTop: vs(16),
    minHeight: vs(42),
    borderRadius: s(8),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F2F4',
  },
  clearButtonText: {
    color: '#4A4E57',
  },
  footer: {
    paddingHorizontal: s(12),
    paddingBottom: vs(24),
  },
});
