import React from 'react';
import { SectionList, StyleSheet } from 'react-native';

import { View } from '@/components/Themed';

import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import type { HomeCategory, HomeSectionItem, HomeViewModel } from './Home.types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

/** Фон поля поиска и кнопки уведомлений (макет). */
const HOME_HEADER_CHROME_BG = 'rgb(240,242,245)';
/** Иконки поиска / меню и placeholder. */
const HOME_HEADER_CHROME_FG = 'hsla(0, 0%, 0%, 0.45)';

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
        searchInputTestID='home-search-input'
        searchMenuButtonTestID='home-search-menu'
        onPressSearchMenu={() => undefined}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        searchFieldBackgroundColor={HOME_HEADER_CHROME_BG}
        searchChromeColor={HOME_HEADER_CHROME_FG}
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
              return <HomeAccordionBlock title={vm.accordionTitle} items={vm.accordionItems} onPressItem={onPressItem} />;
            case 'featured':
              return (
                <HomeFeaturedHorizontal title={vm.featuredTitle} items={vm.featuredItems} onPressItem={onPressItem} />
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

