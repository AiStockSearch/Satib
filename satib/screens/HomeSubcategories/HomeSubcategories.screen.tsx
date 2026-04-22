import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getFloatingBottomTabClearance } from '@/components/AppBottomTabs/metrics';
import type { AppRestyleTheme } from '@/theme';
import { vs } from '@/utils/scale';
import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { BlocksSectionList } from '@/components/Organisms/BlocksSectionList';
import {
  buildHomeOverlayMode,
  ScreenOverlayState,
  type ScreenOverlayMode,
} from '@/components/Organisms/ScreenOverlayState';
import { AppHeader } from '@/wrapper/AppHeader';
import { createHomeBlocksRenderers } from './components/HomeBlocksRenderers';
import { HOME_BLOCK_IDS } from './homeBlocksConfig';
import { getVisibleHomeBlockKinds } from '@/screens/Home/homeBlocksConfig';

import type { HomeBlock, HomeViewProps } from './HomeSubcategories.types';
import { colors as colorsConstants } from '@/constants/Colors';

export function HomeSubcategoriesView({
  vm,
  copy,
  headerCopy,
  subcategoriesSectionTitle,
  subcategoriesToolbarCopy,
  sortToolbarActive,
  filtersBadgeVisible,
  onPressSortToolbar,
  onPressFiltersToolbar,
  showOnMap = true,
  onPressShowOnMap,
  onPressBack,
  searchQuery,
  onChangeSearchQuery,
  isInitialLoading = false,
  isRefreshing = false,
  isAllEmpty = false,
  canLoadMoreRecommendations = false,
  onLoadMoreRecommendations,
  onRetryAll,
  overlayBackAction,
  status,
  onPressSearchMenu,
  onSubmitSearchQuery,
  onPressItem,
  onPressCategory,
  appHeaderRightActions,
  recommendationsFavorite,
}: HomeViewProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme<AppRestyleTheme>();

  const listBottomPadding = React.useMemo(
    () => getFloatingBottomTabClearance(insets.bottom),
    [insets.bottom]
  );

  const blocks = React.useMemo(
    () =>
      getVisibleHomeBlockKinds().map((kind) => ({ kind, id: HOME_BLOCK_IDS[kind] })) as HomeBlock[],
    []
  );

  const dynamicStyles = React.useMemo(
    () =>
      StyleSheet.create({
        shell: {
          flex: 1,
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [colorsConstants.mainColor.background],
  );

  const renderers = React.useMemo(
    () =>
      createHomeBlocksRenderers({
        vm,
        status,
        subcategoriesSectionTitle,
        subcategoriesToolbarCopy,
        recommendationsEmptyCopy: {
          text: copy.recommendationsEmptyText,
          description: copy.recommendationsEmptyDescription,
        },
        onPressCategory,
        onPressItem,
        showOnMap,
        onPressShowOnMap,
        onPressSortToolbar,
        onPressFiltersToolbar,
        sortToolbarActive,
        filtersBadgeVisible,
        recommendationsFavorite,
      }),
    [
      onPressCategory,
      onPressFiltersToolbar,
      onPressItem,
      showOnMap,
      onPressShowOnMap,
      onPressSortToolbar,
      recommendationsFavorite,
      sortToolbarActive,
      filtersBadgeVisible,
      status,
      subcategoriesSectionTitle,
      subcategoriesToolbarCopy,
      copy.recommendationsEmptyDescription,
      copy.recommendationsEmptyText,
      vm,
    ]
  );

  const overlayMode: ScreenOverlayMode = buildHomeOverlayMode({ isAllEmpty, isInitialLoading, isRefreshing });

  return (
    <>
    <View style={[styles.container, dynamicStyles.shell]} testID='home-subcategories-screen'>
      <AppHeader
        mode='search'
        goBack={!!onPressBack ? true : undefined}
        title={headerCopy.searchTitle}
        testID='home-subcategories-app-header'
        onSubmitSearchQuery={onSubmitSearchQuery}
        searchQuery={searchQuery}
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        onChangeSearchQuery={onChangeSearchQuery}
        searchPlaceholder={headerCopy.searchPlaceholder}
        searchInputTestID='home-subcategories-search-input'
        searchMenuButtonTestID='home-subcategories-search-menu'
        onPressSearchMenu={onPressSearchMenu}
        rightActions={appHeaderRightActions}
      />
      <View style={styles.content}>
        <ScreenOverlayState
          mode={overlayMode}
          copy={copy}
          onRetry={onRetryAll}
          backAction={overlayBackAction}
          overlayBackgroundColor={theme.colors.backgroundSurface}
        >
          {status.subcategories.isLoading && !isInitialLoading ? (
            <View testID='home-subcategories-categories-loading' style={styles.categoriesLoadingPlaceholder} />
          ) : null}
          <BlocksSectionList
            testID='home-subcategories-section-list'
            blocks={blocks}
            contentContainerStyle={[styles.listContent, { paddingBottom: listBottomPadding }]}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            initialNumToRender={8}
            windowSize={5}
            renderers={renderers}
            listFooter={
              <View style={styles.footerWrap}>
                <HomeRecommendationsLoadMore
                  visible={
                    canLoadMoreRecommendations && !status.recommendations.isError && !status.recommendations.isEmpty
                  }
                  onPress={onLoadMoreRecommendations}
                />
                <View style={styles.footerSpacer} />
              </View>
            }
          />
        </ScreenOverlayState>
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    position: 'relative',
  },
  listContent: {},
  categoriesLoadingPlaceholder: {
    height: vs(1),
  },
  footerWrap: {
    flex: 1,
  },
  footerSpacer: {
    height: vs(16),
  },
});

