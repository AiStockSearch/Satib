import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const searchableListModalStyles = StyleSheet.create({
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
    paddingBottom: vs(8),
  },
  optionRow: {
    minHeight: vs(40),
    backgroundColor: '#ededed',
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionRowSelected: {
    backgroundColor: '#dfeef8',
  },
  optionRowDisabled: {
    opacity: 0.55,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    flex: 1,
  },
  optionLabel: {
    color: '#2c2d34',
    fontSize: ms(14),
    fontWeight: '700',
    lineHeight: vs(16),
  },
  optionSubtitle: {
    color: '#6a6d75',
    fontSize: ms(12),
    marginTop: vs(2),
  },
  optionRight: {
    color: '#2c2d34',
    fontSize: ms(16),
    lineHeight: vs(16),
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
  submitButton: {
    marginTop: vs(10),
    minHeight: vs(40),
    borderRadius: ms(10),
    backgroundColor: '#2c2d34',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(14),
  },
  submitButtonText: {
    color: '#fff',
    fontSize: ms(14),
    fontWeight: '700',
  },
});
