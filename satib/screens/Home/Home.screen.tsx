import React from 'react';
import { SectionList, StyleSheet } from 'react-native';

import { View } from '@/components/Themed';

import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';
import type { HomeCategory, HomeSectionItem, HomeViewModel } from './Home.types';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';

/** `--color-bg-subtle` / макет главной. */
const HOME_HEADER_CHROME_BG = '#F2F6F9';
/** `--color-text-tertiary`: иконки поиска / меню и placeholder. */
const HOME_HEADER_CHROME_FG = '#969DA3';

export type HomeViewProps = {
  vm: HomeViewModel;
  onPressItem: (item: HomeSectionItem) => void;
  onPressCategory: (category: HomeCategory) => void;
  appHeaderRightActions: AppHeaderAction[];
};

type HomeBlockKind = 'subcategories' | 'accordion' | 'featured' | 'recommendations';

type HomeBlock = {
  id: string;
  kind: HomeBlockKind;
};

export function HomeView({ vm, onPressItem, onPressCategory, appHeaderRightActions }: HomeViewProps) {
  const insets = useSafeAreaInsets();
  const sections = React.useMemo(
    (): Array<{ title: string; data: HomeBlock[] }> => [
      { title: '', data: [{ id: 'home-block-subcategories', kind: 'subcategories' }] },
      { title: '', data: [{ id: 'home-block-accordion', kind: 'accordion' }] },
      { title: '', data: [{ id: 'home-block-featured', kind: 'featured' }] },
      { title: '', data: [{ id: 'home-block-recommendations', kind: 'recommendations' }] },
    ],
    []
  );

  const footerStyles = React.useMemo(
    () => ({
      height: insets.bottom + vs(30),
    }),
    [insets.bottom],
  );
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <View style={styles.container} testID='home-screen'>
      <AppHeader
        testID='home-app-header'
        title={vm.title}
        mode='search'
        searchChromeLayout='home'
        searchInputTestID='home-search-input'
        searchMenuButtonTestID='home-search-menu'
        onPressSearchMenu={() => undefined}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        searchFieldBackgroundColor={HOME_HEADER_CHROME_BG}
        searchChromeColor={HOME_HEADER_CHROME_FG}
        searchRightActionTileBackgroundColor={HOME_HEADER_CHROME_BG}
        rightActions={appHeaderRightActions}
      />
      <SectionList
        testID='home-main-section-list'
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        windowSize={5}
        renderSectionHeader={() => null}
        renderItem={({ item }) => {
          switch (item.kind) {
            case 'subcategories':
              return (
                <HomeSubcategoriesHorizontalGridCarousel categories={vm.categories} onPressCategory={onPressCategory} />
              );
            case 'accordion':
              if (vm.accordionItems.length === 0) {
                return null;
              }
              return (
                <HomeAccordionBlock
                  title={vm.accordionTitle}
                  items={vm.accordionItems}
                  onPressItem={(item: HomeAccordionCardItem) =>
                    onPressItem({ ...item, priceText: '' })
                  }
                />
              );
            case 'featured':
              return (
                <HomeFeaturedHorizontal
                  items={vm.featuredItems}
                  onPressItem={(item: HomeSectionItem) => onPressItem(item)} />
              );
            case 'recommendations':
              return (
                <HomeRecommendationsGrid
                  title={vm.recommendationsTitle}
                  items={vm.recommendationsItems}
                  onPressItem={onPressItem}
                />
              );
            default:
              return null;
          }
        }}
        ItemSeparatorComponent={null}
        ListFooterComponent={<View style={footerStyles} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  listContent: {
    paddingBottom: 28,
  },
});

