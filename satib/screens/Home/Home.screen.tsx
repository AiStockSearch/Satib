import React from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';

import type { HomeAccordionCardItem } from '@/components/Molecules/HomeAccordionCard';
import { HomeAccordionBlock } from '@/components/Organisms/HomeAccordionBlock';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeGlobalEmptyState } from '@/components/Organisms/HomeGlobalEmptyState';
import { HomeInitialLoadingState } from '@/components/Organisms/HomeInitialLoadingState';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';
import { ResilientBlockShell } from '@/components/Organisms/ResilientBlockShell';
import { HomeSubcategoriesAnimatedBlockConnected } from '@/components/Organisms/HomeSubcategoriesAnimatedBlock';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import { HOME_OFFER_CARD_FEATURED_DESIGN_H } from '@/components/Molecules/HomeOfferCard/HomeOfferCardFeatured.styles';
import { HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT } from '@/components/Organisms/HomeRecommendationsGrid/HomeRecommendationsGrid';
import type { HomeCategory, HomeSectionItem, HomeViewModel } from './Home.types';
import { HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT } from '@/components/Organisms/HomeAccordionParallaxCarousel/HomeAccordionParallaxCarousel';

export const HOME_HEADER_CHROME_BG = '#F2F6F9';
export const HOME_HEADER_CHROME_FG = '#969DA3';

type HomeCopy = {
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
  emptyTitle: string;
  emptySubtitle: string;
};

export type HomeViewProps = {
  vm: HomeViewModel;
  copy: HomeCopy;
  onPressSearchMenu?: () => void;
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
  onPressNotifications: () => void;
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
        <HomeGlobalEmptyState
        
        onRetry={onRetryAll}
        title={copy?.emptyTitle}
        subtitle={copy?.emptySubtitle}
        />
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
  onPressSearchMenu,
  onPressItem,
  onPressCategory,
  onPressNotifications,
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
        return (
          <ResilientBlockShell
            blockId='home-block-accordion'
            loaderColor={HOME_HEADER_CHROME_FG}
            status={{
              isLoading: status.accordion.isLoading,
              isError: status.accordion.isError,
              isEmpty: status.accordion.isEmpty || vm.accordionItems.length === 0,
            }}
            loadingMinHeight={HOME_ACCORDION_PARALLAX_CAROUSEL_MIN_HEIGHT}
            renderContent={() => {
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
            }}
          />
        );

      case 'featured':
        return (
          <ResilientBlockShell
            blockId='home-block-featured'
            loaderColor={HOME_HEADER_CHROME_FG}
            loadingMinHeight={vs(HOME_OFFER_CARD_FEATURED_DESIGN_H)}
            status={status.featured}
            renderContent={() => <HomeFeaturedHorizontal items={vm.featuredItems} onPressItem={onPressItem} />}
          />
        );

      case 'recommendations':
        return (
          <ResilientBlockShell
            blockId='home-block-recommendations'
            loaderColor={HOME_HEADER_CHROME_FG}
            loadingMinHeight={HOME_RECOMMENDATIONS_GRID_MIN_HEIGHT}
            status={{
              isLoading: status.recommendations.isLoading && vm.recommendationsItems.length === 0,
              isError: status.recommendations.isError,
              isEmpty: status.recommendations.isEmpty,
            }}
            renderContent={() => (
              <HomeRecommendationsGrid
                title={vm.recommendationsTitle}
                items={vm.recommendationsItems}
                onPressItem={onPressItem}
              />
            )}
          />
        );

      default:
        return null;
    }
  }, [
    onPressCategory,
    onPressItem,
    status.accordion.isEmpty,
    status.accordion.isError,
    status.accordion.isLoading,
    status.categories.isEmpty,
    status.categories.isError,
    status.categories.isLoading,
    status.featured.isEmpty,
    status.featured.isError,
    status.featured.isLoading,
    status.recommendations.isEmpty,
    status.recommendations.isError,
    status.recommendations.isLoading,
    vm.accordionItems,
    vm.accordionTitle,
    vm.categories,
    vm.featuredItems,
    vm.recommendationsItems,
    vm.recommendationsTitle,
  ]);

  return (
    <View style={styles.container} testID='home-screen'>
      <AppHeader
          mode='search'
          variant='light'
          title='Поиск'
          testID='home-search-header'
          searchQuery={searchQuery}
          onChangeSearchQuery={(value: string) => setSearchQuery(value)}
          searchPlaceholder='Поиск...'
          searchInputTestID='home-search-input'
          searchMenuButtonTestID='home-search-menu'
          onPressSearchMenu={onPressSearchMenu}
          rightActions={[
            {
              key: 'bell',
              testID: 'home-notifications-button',
              accessibilityLabel: 'Уведомления',
              icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
              badge: 'dot',
              onPress: onPressNotifications,
            },
          ]}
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
    backgroundColor: HOME_HEADER_CHROME_BG,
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: HOME_HEADER_CHROME_BG,
  },
});

