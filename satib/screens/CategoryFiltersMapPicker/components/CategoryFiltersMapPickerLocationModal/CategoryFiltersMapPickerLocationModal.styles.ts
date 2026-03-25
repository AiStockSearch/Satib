import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const categoryFiltersMapPickerLocationModalStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: s(14),
    borderTopRightRadius: s(14),
    paddingBottom: vs(24),
    maxHeight: '55%',
  },
  title: {
    textAlign: 'center',
    paddingVertical: vs(14),
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  row: {
    paddingVertical: vs(14),
    paddingHorizontal: s(20),
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: {
    fontSize: s(16),
  },
  close: {
    marginTop: vs(8),
    alignSelf: 'center',
    paddingVertical: vs(10),
    paddingHorizontal: s(24),
  },
  closeLabel: {
    fontSize: s(16),
  },
});
