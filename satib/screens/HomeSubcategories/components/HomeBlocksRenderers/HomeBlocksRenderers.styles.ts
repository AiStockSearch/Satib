import { StyleSheet } from 'react-native';
import { vs } from 'react-native-size-matters';

import { s } from '@/utils/scale';

export const homeBlocksRenderersStyles = StyleSheet.create({
  subcategoriesHeading: {
    paddingHorizontal: s(16),
  },
  featuredToolbar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(10),
    marginVertical: vs(10),
  },
});
