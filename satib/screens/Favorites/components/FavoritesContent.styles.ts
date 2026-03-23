import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const favoritesContentStyles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: s(12),
    paddingTop: vs(10),
    paddingBottom: vs(24),
  },
  column: {
    gap: s(12),
    marginBottom: vs(14),
  },
  savedContent: {
    paddingHorizontal: s(12),
    paddingTop: vs(6),
    paddingBottom: vs(24),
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
