import React, { memo, useMemo } from 'react';
import { Pressable, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { vs } from 'react-native-size-matters';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import { SortSelectWithSearch } from '@/components/Molecules/SortSelectWithSearch';
import { Typography } from '@/components/Typography';
import { View as ThemedView } from '@/components/Themed';
import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import { s } from '@/utils/scale';

import type { RealEstateCategoryViewModel } from './RealEstateCategory.types';

const HEADER_CHROME_BG = '#F0F2F5';
const HEADER_CHROME_FG = 'rgba(0,0,0,0.45)';
const FILTER_BTN_BG = '#3A3A3C';
const TOOLBAR_BTN_HEIGHT = s(38);

type RealEstateBlockKind = 'subcategories' | 'sortFilter' | 'accordion' | 'recommendations';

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
      <Pressable
        accessibilityRole='button'
        testID='real-estate-category-filters'
        onPress={onPressFilters}
        style={toolbarStyles.filterBtn}
      >
        <SymbolView
          name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }}
          size={s(16)}
          tintColor='#fff'
        />
        <Typography variant='t' weight='semibold' style={toolbarStyles.filterLabel}>
          {filtersLabel}
        </Typography>
        {activeFiltersCount > 0 ? (
          <View style={toolbarStyles.filterBadge} accessibilityElementsHidden>
            <Typography variant='span' weight='bold' style={toolbarStyles.filterBadgeText}>
              {String(activeFiltersCount)}
            </Typography>
          </View>
        ) : null}
      </Pressable>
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
}: RealEstateCategoryViewProps) {
  const insets = useSafeAreaInsets();

  const sections = useMemo(
    (): Array<{ title: string; data: RealEstateBlock[] }> => [
      { title: '', data: [{ id: 're-block-subcategories', kind: 'subcategories' }] },
      { title: '', data: [{ id: 're-block-sort-filter', kind: 'sortFilter' }] },
      { title: '', data: [{ id: 're-block-accordion', kind: 'accordion' }] },
      { title: '', data: [{ id: 're-block-recommendations', kind: 'recommendations' }] },
    ],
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

  return (
    <ThemedView style={styles.screen} testID='real-estate-category-screen' lightColor='#fff' darkColor='#000'>
      <AppHeader
        testID='real-estate-category-header'
        title=''
        mode='search'
        goBack
        canGoBack={canGoBack}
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

      <SectionList
        testID='real-estate-category-section-list'
        sections={sections}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={listHeader}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        windowSize={5}
        renderSectionHeader={() => null}
        renderItem={({ item }) => {
          switch (item.kind) {
            case 'subcategories':
              return (
                <HomeSubcategoriesHorizontalGridCarousel
                  categories={vm.subcategories}
                  onPressCategory={onPressSubcategory}
                />
              );
            case 'sortFilter':
              return (
                <RealEstateSortFilterToolbar
                  sortLabel={vm.sortLabel}
                  sortDescription={sortDescription}
                  sortOptions={sortOptions}
                  selectedSortId={selectedSortId}
                  filtersLabel={vm.filtersLabel}
                  activeFiltersCount={vm.activeFiltersCount}
                  onSelectSort={onSelectSort}
                  onPressFilters={onPressFilters}
                />
              );
            case 'accordion':
              if (vm.accordionItems.length === 0) {
                return null;
              }
              return (
                <HomeAccordionBlock title={vm.accordionTitle} items={vm.accordionItems} onPressItem={onPressItem} />
              );
            case 'recommendations':
              return (
                <HomeRecommendationsGrid
                  title={vm.recommendationsTitle}
                  items={vm.recommendationsItems}
                  onPressItem={onPressItem}
                  titlePresentation='sectionHeader'
                />
              );
            default:
              return null;
          }
        }}
        ItemSeparatorComponent={null}
        ListFooterComponent={<View style={footerStyles} />}
      />
    </ThemedView>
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
