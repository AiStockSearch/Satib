import { StyleSheet } from 'react-native';

import { s } from '@/utils/scale';

export const TOOLBAR_BTN_HEIGHT = s(38);

export const realEstateSortFilterToolbarLayoutStyles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: s(16),
    marginTop: s(4),
    marginBottom: s(8),
    gap: s(10),
  },
});
