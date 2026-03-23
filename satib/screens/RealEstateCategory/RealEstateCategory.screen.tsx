import React, { memo, useMemo, useState } from 'react';
import { Modal, Pressable, SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { vs } from 'react-native-size-matters';

import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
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
  onPressSubcategory: (category: HomeCategory) => void;
  onPressItem: (item: HomeSectionItem) => void;
};

function RealEstateSortFilterToolbar({
  sortLabel,
  filtersLabel,
  activeFiltersCount,
  onPressSort,
  onPressFilters,
}: {
  sortLabel: string;
  filtersLabel: string;
  activeFiltersCount: number;
  onPressSort: () => void;
  onPressFilters: () => void;
}) {
  return (
    <View style={toolbarStyles.toolbar} testID='real-estate-category-sort-filter-toolbar'>
      <Pressable
        accessibilityRole='button'
        testID='real-estate-category-sort'
        onPress={onPressSort}
        style={toolbarStyles.sortBtn}
      >
        <SymbolView
          name={{ ios: 'arrow.up.arrow.down', android: 'swap_vert', web: 'swap_vert' }}
          size={s(18)}
          tintColor='rgba(0,0,0,0.55)'
        />
        <Typography variant='t' weight='medium' style={toolbarStyles.sortLabel}>
          {sortLabel}
        </Typography>
      </Pressable>
      <Pressable
        accessibilityRole='button'
        testID='real-estate-category-filters'
        onPress={onPressFilters}
        style={toolbarStyles.filterBtn}
      >
        <SymbolView
          name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }}
          size={s(18)}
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

function RealEstateSimpleModal({
  visible,
  title,
  closeLabel,
  onRequestClose,
  testID,
}: {
  visible: boolean;
  title: string;
  closeLabel: string;
  onRequestClose: () => void;
  testID: string;
}) {
  return (
    <Modal visible={visible} transparent animationType='fade' onRequestClose={onRequestClose}>
      <Pressable
        accessibilityRole='button'
        style={modalStyles.backdrop}
        onPress={onRequestClose}
        testID={`${testID}-backdrop`}
      >
        <Pressable style={modalStyles.sheet} onPress={(e) => e.stopPropagation()} testID={testID}>
          <Typography variant='h1' weight='semibold' style={modalStyles.modalTitle}>
            {title}
          </Typography>
          <Pressable
            accessibilityRole='button'
            testID={`${testID}-close`}
            onPress={onRequestClose}
            style={modalStyles.closeBtn}
          >
            <Typography variant='t' weight='semibold' style={modalStyles.closeLabel}>
              {closeLabel}
            </Typography>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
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
  onPressSubcategory,
  onPressItem,
}: RealEstateCategoryViewProps) {
  const insets = useSafeAreaInsets();
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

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

      <RealEstateSimpleModal
        visible={sortModalVisible}
        title={vm.sortModalTitle}
        closeLabel={vm.closeModalLabel}
        onRequestClose={() => setSortModalVisible(false)}
        testID='real-estate-category-sort-modal'
      />
      <RealEstateSimpleModal
        visible={filterModalVisible}
        title={vm.filterModalTitle}
        closeLabel={vm.closeModalLabel}
        onRequestClose={() => setFilterModalVisible(false)}
        testID='real-estate-category-filter-modal'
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
                  filtersLabel={vm.filtersLabel}
                  activeFiltersCount={vm.activeFiltersCount}
                  onPressSort={() => setSortModalVisible(true)}
                  onPressFilters={() => setFilterModalVisible(true)}
                />
              );
            case 'accordion':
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
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    paddingVertical: s(8),
  },
  sortLabel: {
    color: 'rgba(0,0,0,0.85)',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
    backgroundColor: FILTER_BTN_BG,
    paddingHorizontal: s(16),
    paddingVertical: s(10),
    borderRadius: s(12),
    position: 'relative',
  },
  filterLabel: {
    color: '#fff',
  },
  filterBadge: {
    position: 'absolute',
    top: -6,
    right: -4,
    minWidth: s(20),
    height: 20,
    borderRadius: s(999),
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(5),
  },
  filterBadgeText: {
    color: '#fff',
    fontSize: s(11),
  },
});

const modalStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    paddingHorizontal: s(24),
  },
  sheet: {
    backgroundColor: '#fff',
    borderRadius: s(16),
    padding: s(20),
  },
  modalTitle: {
    marginBottom: s(16),
  },
  closeBtn: {
    alignSelf: 'flex-start',
    paddingVertical: s(8),
  },
  closeLabel: {
    color: 'rgba(0,0,0,0.85)',
  },
});
