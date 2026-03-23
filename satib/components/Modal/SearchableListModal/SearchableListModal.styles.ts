import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const searchableListModalStyles = StyleSheet.create({
  card: {
    width: '100%',
    alignSelf: 'center',
    borderTopLeftRadius: ms(20),
    borderTopRightRadius: ms(20),
  },
  searchInput: {
    minHeight: vs(40),
    backgroundColor: '#ededed',
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    marginBottom: vs(10),
    color: '#2c2d34',
    fontSize: ms(14),
  },
  listContent: {
    gap: vs(10),
    paddingBottom: vs(28),
  },
  list: {
    flexGrow: 0,
    minHeight: vs(120),
  },
  sectionTitle: {
    color: '#6a6d75',
    fontSize: ms(12),
    marginTop: vs(6),
    marginBottom: vs(4),
    paddingHorizontal: s(4),
  },
  optionRowWrap: {
    borderRadius: ms(10),
    overflow: 'hidden',
  },
  optionRowSelected: {
    backgroundColor: '#dfeef8',
  },
  optionRowDisabled: {
    opacity: 0.55,
  },
  centerState: {
    minHeight: vs(84),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(8),
  },
  stateText: {
    color: '#6a6d75',
    fontSize: ms(13),
  },
  retryButton: {
    marginTop: vs(8),
    minHeight: vs(34),
    borderRadius: ms(10),
    backgroundColor: '#e3e3e3',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(12),
  },
  retryText: {
    color: '#2c2d34',
    fontSize: ms(13),
    fontWeight: '700',
  },
});
