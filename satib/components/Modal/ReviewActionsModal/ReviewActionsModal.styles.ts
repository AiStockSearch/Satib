import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const reviewActionsModalStyles = StyleSheet.create({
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
    minHeight: vs(52),
    borderRadius: ms(8),
    backgroundColor: '#F2F2F3',
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(12),
  },
  label: {
    color: '#23252C',
  },
});
