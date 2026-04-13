import { StyleSheet } from 'react-native';
import { vs } from 'react-native-size-matters';

import { s } from '@/utils/scale';

export const homeBlocksRenderersStyles = StyleSheet.create({
  subcategoriesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingBottom: vs(4),
    paddingTop: vs(4),
  },
  subcategoriesHeaderTap: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    flex: 1,
  },
  backIconWrap: {
    marginLeft: vs(10),
  },
  subcategoriesTitleWrap: {
    flex: 1,
    paddingHorizontal: s(5),
    marginTop: vs(16),
  },
  subcategoriesHeading: {
    paddingHorizontal: s(5),
    fontSize: s(20),
    lineHeight: s(20),
    fontWeight: '600',
  },
  featuredToolbarWrap: {
    marginHorizontal: s(10),
  },
  sortButtonWrap: {
    position: 'relative',
    flex: 1,
  },
  featuredToolbar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(10),
    marginVertical: vs(10),
  },
});
