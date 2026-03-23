import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const sortingModalStyles = StyleSheet.create({
  card: {
    width: '100%',
    alignSelf: 'center',
    borderTopLeftRadius: ms(20),
    borderTopRightRadius: ms(20),
  },
  closeButton: {
    position: 'absolute',
    right: s(2),
    paddingHorizontal: s(4),
    paddingVertical: vs(4),
    zIndex: 2,
  },
  closeText: {
    color: '#4ea6e9',
    fontSize: ms(12),
    fontWeight: '700',
  },
  title: {
    color: '#22252d',
    fontSize: ms(18),
    fontWeight: '700',
    marginTop: vs(4),
    marginBottom: vs(8),
  },
  optionsList: {
    gap: vs(10),
  },
  optionRow: {
    minHeight: vs(35),
    backgroundColor: '#ededed',
    borderRadius: ms(10),
    paddingHorizontal: s(18),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLabel: {
    color: '#2c2d34',
    fontSize: ms(14),
    fontWeight: '700',
    lineHeight: vs(14),
  },
  optionChevron: {
    color: '#2c2d34',
    fontSize: ms(16),
    fontWeight: '400',
    lineHeight: vs(16),
  },
});
