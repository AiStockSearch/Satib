import React from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeBlockLoadingState } from '@/components/Organisms/HomeBlockLoadingState';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeGlobalEmptyState } from '@/components/Organisms/HomeGlobalEmptyState';
import { HomeInitialLoadingState } from '@/components/Organisms/HomeInitialLoadingState';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';
import { HomeSubcategoriesAnimatedBlockConnected } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';

import type { HomeCategory, HomeSectionItem, HomeViewModel } from './Home.types';

const HOME_HEADER_CHROME_BG = '#F2F6F9';
const HOME_HEADER_CHROME_FG = '#969DA3';

type HomeCopy = {
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
};

export type HomeViewProps = {
  vm: HomeViewModel;
  copy: HomeCopy;
  isInitialLoading?: boolean;
  isRefreshing?: boolean;
  isAllEmpty?: boolean;
  canLoadMoreRecommendations?: boolean;
  onLoadMoreRecommendations?: () => void;
  onRetryAll?: () => void;
  status: {
    categories: { isLoading: boolean; isError: boolean; isEmpty: boolean };
    accordion: { isLoading: boolean; isError: boolean; isEmpty: boolean };
    featured: { isLoading: boolean; isError: boolean; isEmpty: boolean };
    recommendations: { isLoading: boolean; isError: boolean; isEmpty: boolean };
  };
  onPressItem: (item: HomeSectionItem) => void;
  onPressCategory: (category: HomeCategory) => void;
  appHeaderRightActions: AppHeaderAction[];
};

type HomeBlockKind = 'subcategories' | 'accordion' | 'featured' | 'recommendations';

type HomeBlock = {
  id: string;
  kind: HomeBlockKind;
};

export const WrapperChildren = ({ children }: { children: React.ReactNode }) => {
  return (
    <View style={styles.fullscreenOverlay}>
      {children}
    </View>
  );
};

export const ConditionalWrapper = ({
  isAllEmpty,
  isInitialLoading,
  isRefreshing,
  onRetryAll,
  copy,
}: {
  isAllEmpty: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
  onRetryAll?: () => void;
  copy: HomeCopy;
}) => {

  if (isAllEmpty) {
    return (
      <WrapperChildren>
        <HomeGlobalEmptyState onRetry={onRetryAll} />
      </WrapperChildren>
    )
  }
  if (isInitialLoading) {
    return (
      <WrapperChildren>
        <HomeInitialLoadingState
          title={copy.initialLoadingTitle}
          subtitle={copy.initialLoadingSubtitle}
          subtitleColor={HOME_HEADER_CHROME_FG}
        />
      </WrapperChildren>
    )
  }
  if (isRefreshing) {
    return (
      <WrapperChildren>
        <HomeRefreshOverlay />
      </WrapperChildren>
    )
  }
  return null;
}


export function HomeView({
  vm,
  copy,
  isInitialLoading = false,
  isRefreshing = false,
  isAllEmpty = false,
  canLoadMoreRecommendations = false,
  onLoadMoreRecommendations,
  onRetryAll,
  status,
  onPressItem,
  onPressCategory,
  appHeaderRightActions,
}: HomeViewProps) {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = React.useState('');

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
    [insets.bottom]
  );

  const renderItem = React.useCallback(({ item }: { item: HomeBlock }) => {
    switch (item.kind) {
      case 'subcategories':
        return (
          <HomeSubcategoriesAnimatedBlockConnected
            categories={vm.categories}
            status={status.categories}
            onPressCategory={onPressCategory}
            loaderColor={HOME_HEADER_CHROME_FG}
          />
        );

      case 'accordion':
        if (status.accordion.isLoading) {
          return <HomeBlockLoadingState testID='home-block-accordion-loading' color={HOME_HEADER_CHROME_FG} />;
        }
        if (status.accordion.isError || vm.accordionItems.length === 0) return null;

        const accordionItems: HomeAccordionCardItem[] = vm.accordionItems.map((item) => ({
          ...item,
          image: Array.isArray(item.image) ? item.image[0] : item.image,
        }));

        return (
          <HomeAccordionBlock
            title={vm.accordionTitle}
            items={accordionItems}
            onPressItem={(card: HomeAccordionCardItem) => onPressItem({ ...card, priceText: '' })}
          />
        );

      case 'featured':
        if (status.featured.isLoading) {
          return <HomeBlockLoadingState testID='home-block-featured-loading' color={HOME_HEADER_CHROME_FG} />;
        }
        if (status.featured.isError || status.featured.isEmpty) return null;
        return <HomeFeaturedHorizontal items={vm.featuredItems} onPressItem={onPressItem} />;

      case 'recommendations':
        if (status.recommendations.isLoading && vm.recommendationsItems.length === 0) {
          return (
            <HomeBlockLoadingState
              testID='home-block-recommendations-loading'
              color={HOME_HEADER_CHROME_FG}
            />
          );
        }
        if (status.recommendations.isError || status.recommendations.isEmpty) return null;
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
  }, [
    vm.categories,
    vm.accordionItems,
    vm.accordionTitle,
    onPressItem,
    onPressCategory,
    status.categories.isError,
    status.categories.isEmpty,
    status.categories.isLoading,
  ]);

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
      <View style={styles.content}>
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
          renderItem={renderItem}
          ItemSeparatorComponent={null}
          ListFooterComponent={
            <WrapperChildren>
              <HomeRecommendationsLoadMore
                visible={canLoadMoreRecommendations && !status.recommendations.isError && !status.recommendations.isEmpty}
                onPress={onLoadMoreRecommendations}
              />
              <View style={footerStyles} />
            </WrapperChildren>
          }
        />
        <ConditionalWrapper
          isAllEmpty={isAllEmpty}
          isInitialLoading={isInitialLoading}
          isRefreshing={isRefreshing}
          onRetryAll={onRetryAll}
          copy={copy}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 28,
  },
  fullscreenOverlay: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

