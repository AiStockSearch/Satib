import { StyleSheet } from 'react-native';

import { ms, s, vs } from '@/utils/scale';

export const chatCategoriesModalStyles = StyleSheet.create({
  card: {
    borderRadius: ms(16),
    width: '100%',
  },
  closeButton: {
    position: 'absolute',
    right: s(2),
    paddingHorizontal: s(4),
    paddingVertical: vs(4),
    zIndex: 2,
  },
  closeText: {
    color: '#4CB1F3',
    fontSize: ms(12),
  },
  list: {
    marginTop: vs(8),
    gap: vs(8),
  },
  row: {
    minHeight: vs(38),
    borderRadius: ms(8),
    backgroundColor: '#F2F2F3',
    paddingHorizontal: s(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(10),
  },
  label: {
    color: '#23252C',
    flex: 1,
    fontSize: ms(14),
    lineHeight: ms(14),
    letterSpacing: -0.5,
  },
  chevron: {
    color: '#9CA3AF',
    fontSize: ms(24),
    lineHeight: ms(24),
  },
});
