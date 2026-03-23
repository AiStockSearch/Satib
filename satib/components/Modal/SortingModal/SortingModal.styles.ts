import { StyleSheet } from 'react-native';
import { ms, s, vs } from '@/utils/scale';

export const sortingModalStyles = StyleSheet.create({
  card: {
    width: '100%',
    alignSelf: 'center',
    borderTopLeftRadius: ms(20),
    borderTopRightRadius: ms(20),
  },
  optionsList: {
    gap: vs(10),
  },
  optionRow: {
    minHeight: vs(38),
    backgroundColor: '#ededed',
    borderRadius: ms(10),
    paddingHorizontal: s(14),
  },
});
