import { StyleSheet } from 'react-native';
import { vs } from 'react-native-size-matters';

import { s } from '@/utils/scale';

export const homeBlocksRenderersStyles = StyleSheet.create({
  subcategoriesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  subcategoriesHeaderTap: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    flex: 1,
  },
  backIconWrap: {
    marginTop: vs(4),
    marginLeft: vs(10),
  },
  subcategoriesTitleWrap: {
    flex: 1,
  },
  subcategoriesHeading: {
    paddingHorizontal: s(16),
  },
  featuredToolbarWrap: {
    marginHorizontal: 10,
  },
  featuredToolbar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(10),
    marginVertical: vs(10),
  },
});
