import React from 'react';
import { SectionList, StyleSheet } from 'react-native';

import { View } from '@/components/Themed';

import { HomeSearchFakeHeader } from '@/components/Organisms/HomeSearchFakeHeader';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeSubcategoriesHorizontalGridCarousel } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import type { HomeSectionItem, HomeViewModel } from './Home.types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';

export type HomeViewProps = {
  vm: HomeViewModel;
  onPressItem: (item: HomeSectionItem) => void;
};

type HomeBlockKind = 'subcategories' | 'accordion' | 'featured' | 'recommendations';

type HomeBlock = {
  id: string;
  kind: HomeBlockKind;
};

export function HomeView({ vm, onPressItem }: HomeViewProps) {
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

  const footerStyles = { height: insets.bottom + vs(30) };

  return (
    <View style={styles.container} testID='home-screen'>
      <HomeSearchFakeHeader title={vm.title} onPressMenu={() => undefined} onPressNotifications={() => undefined} />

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
              return <HomeSubcategoriesHorizontalGridCarousel categories={vm.categories} onPressOffer={onPressItem} />;
            case 'accordion':
              return <HomeAccordionBlock title={vm.accordionTitle} items={vm.accordionItems} onPressItem={onPressItem} />;
            case 'featured':
              return <HomeFeaturedHorizontal title={vm.featuredTitle} items={vm.featuredItems} onPressItem={onPressItem} />;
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
  },
  listContent: {
    paddingBottom: 28,
  },
  footerSpacer: {
    height: 16,
  },
});

