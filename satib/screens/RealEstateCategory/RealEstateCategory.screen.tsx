import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';

import { BlocksSectionList } from '@/components/Organisms/BlocksSectionList';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import { AppHeader } from '@/wrapper/AppHeader';

import { RealEstateSortFilterToolbar } from './components/RealEstateSortFilterToolbar';
import { createRealEstateBlocksRenderers } from './components/RealEstateBlocksRenderers';
import { realEstateCategoryScreenStyles } from './RealEstateCategory.screen.styles';
import type { RealEstateCategoryViewProps } from './RealEstateCategory.types';
import {
  REAL_ESTATE_BLOCK_IDS,
  REAL_ESTATE_BLOCK_KINDS,
  type RealEstateBlockKind,
} from '@/screens/RealEstateCategory/realEstateBlocksConfig';

export type { RealEstateCategoryViewProps } from './RealEstateCategory.types';

type RealEstateBlock = {
  id: string;
  kind: RealEstateBlockKind;
};

export const RealEstateCategoryView = memo(function RealEstateCategoryView({
  vm,
  searchQuery,
  onChangeSearchQuery,
  canGoBack,
  onPressBack,
  rightActions,
  onPressSearchMenu,
  onPressFilters,
  onPressSubcategory,
  onPressItem,
  selectedSortId,
  sortDescription,
  sortOptions,
  onSelectSort,
  status,
}: RealEstateCategoryViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();

  const blocks = useMemo(
    () => REAL_ESTATE_BLOCK_KINDS.map((kind) => ({ kind, id: REAL_ESTATE_BLOCK_IDS[kind] })) as RealEstateBlock[],
    []
  );

  const listHeader = useMemo(
    () => (
      <Typography variant='title' weight='bold' style={realEstateCategoryScreenStyles.pageHeading}>
        {vm.categoryHeading}
      </Typography>
    ),
    [vm.categoryHeading]
  );

  const footerStyles = { height: insets.bottom + vs(30) };

  const renderers = useMemo(
    () =>
      createRealEstateBlocksRenderers({
        vm,
        sort: {
          sortDescription,
          sortOptions,
          selectedSortId,
          onSelectSort,
          onPressFilters,
        },
        status,
        onPressSubcategory,
        onPressItem,
        RealEstateSortFilterToolbar,
      }),
    [onPressFilters, onPressItem, onPressSubcategory, onSelectSort, selectedSortId, sortDescription, sortOptions, status, vm]
  );

  return (
    <>
      <AppHeader
        variant='light'
        testID='real-estate-category-header'
        title=''
        mode='search'
        goBack={canGoBack}
        onPressBack={onPressBack}
        searchQuery={searchQuery}
        onChangeSearchQuery={onChangeSearchQuery}
        searchInputTestID='real-estate-category-search-input'
        searchMenuButtonTestID='real-estate-category-search-menu'
        onPressSearchMenu={onPressSearchMenu}
        searchFieldBackgroundColor={colors.realEstateHeaderSearchCanvas}
        searchChromeColor={colors.realEstateHeaderSearchGlyph}
        rightActions={rightActions}
      />

      <BlocksSectionList
        testID='real-estate-category-section-list'
        blocks={blocks}
        listHeader={listHeader}
        contentContainerStyle={realEstateCategoryScreenStyles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        windowSize={5}
        renderers={renderers}
        listFooter={<View style={footerStyles} />}
      />
    </>
  );
});
