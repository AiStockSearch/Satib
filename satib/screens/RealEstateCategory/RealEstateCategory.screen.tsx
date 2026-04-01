import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import { SortSelectWithSearch } from '@/components/Molecules/SortSelectWithSearch';
import { Typography } from '@/components/Typography';
import { FiltersActionButton } from '@/components/Molecules/FiltersActionButton';
import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import { s } from '@/utils/scale';
import { BlocksSectionList } from '@/components/Organisms/BlocksSectionList';

import type { RealEstateCategoryViewModel } from './RealEstateCategory.types';
import { createRealEstateBlocksRenderers } from './components/RealEstateBlocksRenderers';
import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';
import {
  REAL_ESTATE_BLOCK_IDS,
  REAL_ESTATE_BLOCK_KINDS,
  type RealEstateBlockKind,
} from '@/screens/RealEstateCategory/realEstateBlocksConfig';

const HEADER_CHROME_BG = '#F0F2F5';
const HEADER_CHROME_FG = 'rgba(0,0,0,0.45)';
const FILTER_BTN_BG = '#3A3A3C';
const TOOLBAR_BTN_HEIGHT = s(38);

type RealEstateBlock = {
  id: string;
  kind: RealEstateBlockKind;
};

export type RealEstateCategoryViewProps = {
  vm: RealEstateCategoryViewModel;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  canGoBack: boolean;
  onPressBack: () => void;
  rightActions: AppHeaderAction[];
  onPressSearchMenu: () => void;
  onPressFilters: () => void;
  onPressSubcategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
  selectedSortId: string;
  sortDescription: string;
  sortOptions: SortSelectOption[];
  onSelectSort: (sortId: string) => void;
  status: BlocksStatusMap<RealEstateBlockKind>;
};

function RealEstateSortFilterToolbar({
  sortLabel,
  sortDescription,
  sortOptions,
  selectedSortId,
  filtersLabel,
  activeFiltersCount,
  onSelectSort,
  onPressFilters,
}: {
  sortLabel: string;
  sortDescription: string;
  sortOptions: SortSelectOption[];
  selectedSortId: string;
  filtersLabel: string;
  activeFiltersCount: number;
  onSelectSort: (sortId: string) => void;
  onPressFilters: () => void;
}) {
  return (
    <View style={toolbarStyles.toolbar} testID='real-estate-category-sort-filter-toolbar'>
      <View style={toolbarStyles.sortBtn}>
        <SortSelectWithSearch
          title={sortLabel}
          value={sortDescription}
          options={sortOptions}
          selectedId={selectedSortId}
          onSelect={onSelectSort}
          testIDPrefix='real-estate-category-sort'
        />
      </View>
      <FiltersActionButton
        testID='real-estate-category-filters'
        label={filtersLabel}
        activeCount={activeFiltersCount}
        onPress={onPressFilters}
      />
    </View>
  );
}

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
  const insets = useSafeAreaInsets();

  const blocks = useMemo(
    () => REAL_ESTATE_BLOCK_KINDS.map((kind) => ({ kind, id: REAL_ESTATE_BLOCK_IDS[kind] })) as RealEstateBlock[],
    []
  );

  const listHeader = useMemo(
    () => (
      <Typography variant='title' weight='bold' style={styles.pageHeading}>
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
        searchFieldBackgroundColor={HEADER_CHROME_BG}
        searchChromeColor={HEADER_CHROME_FG}
        rightActions={rightActions}
      />

      <BlocksSectionList
        testID='real-estate-category-section-list'
        blocks={blocks}
        listHeader={listHeader}
        contentContainerStyle={styles.listContent}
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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  pageHeading: {
    paddingHorizontal: s(16),
    paddingTop: s(8),
    paddingBottom: s(4),
  },
  listContent: {
    paddingBottom: 28,
  },
});

const toolbarStyles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: s(16),
    marginTop: s(4),
    marginBottom: s(8),
    gap: s(10),
  },
  sortBtn: {
    flex: 1,
    borderWidth: 1,
    backgroundColor: '#fff',
    borderColor: 'rgba(0,0,0,0.08)',
    borderRadius: s(12),
    position: 'relative',
    minHeight: TOOLBAR_BTN_HEIGHT,
  },
  filterBtn: {
    flex: 0.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(6),
    height: TOOLBAR_BTN_HEIGHT,
    paddingHorizontal: s(12),
    backgroundColor: FILTER_BTN_BG,
    borderRadius: s(12),
    position: 'relative',
  },
  filterLabel: {
    color: '#fff',
    fontSize: s(14),
    fontWeight: '600',
    lineHeight: s(16),
  },
  filterBadge: {
    position: 'absolute',
    top: -5,
    right: -4,
    minWidth: s(18),
    height: s(18),
    borderRadius: s(999),
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(4),
  },
  filterBadgeText: {
    color: '#fff',
    fontSize: s(10),
  },
});
