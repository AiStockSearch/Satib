import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const advertisementStatusesModalStyles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: ms(16),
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
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  label: {
    color: '#23252C',
    fontSize: ms(14),
    lineHeight: ms(16),
  },
  count: {
    color: '#949DA5',
    fontSize: ms(14),
    lineHeight: ms(16),
  },
  chevron: {
    color: '#949DA5',
    fontSize: ms(18),
    lineHeight: ms(18),
  },
});
