import { StyleSheet } from 'react-native';
import { s, vs } from '@/utils/scale';

export const categoryFiltersMapPickerExploreModalStyles = StyleSheet.create({
  sheetWrap: {
    maxHeight: '78%',
    borderTopLeftRadius: s(14),
    borderTopRightRadius: s(14),
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingBottom: vs(10),
  },
  handle: {
    alignSelf: 'center',
    width: s(36),
    height: vs(4),
    borderRadius: s(2),
    marginTop: vs(8),
    marginBottom: vs(6),
  },
  title: {
    textAlign: 'center',
    marginBottom: vs(8),
    paddingHorizontal: s(16),
  },
  search: {
    marginHorizontal: s(12),
    marginBottom: vs(8),
    borderRadius: s(10),
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: s(12),
    paddingVertical: vs(10),
    fontSize: s(15),
  },
  list: {
    flexGrow: 1,
  },
  card: {
    marginHorizontal: s(12),
    marginBottom: vs(8),
    padding: s(12),
    borderRadius: s(10),
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardTitle: {
    marginBottom: vs(4),
  },
  cardPrice: {
    marginBottom: vs(4),
  },
  cardMeta: {
    fontSize: s(13),
  },
  chevronHint: {
    marginTop: vs(4),
    fontSize: s(12),
  },
});

