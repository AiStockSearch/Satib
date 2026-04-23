import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { BlocksSectionList } from '@/components/Organisms/BlocksSectionList';
import { AppHeader } from '@/wrapper/AppHeader';
import { buildHomeOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/buildHomeOverlayMode';
import { createHomeBlocksRenderers } from './components/HomeBlocksRenderers';
import { HOME_BLOCK_IDS, getVisibleHomeBlockKinds } from '@/screens/Home/homeBlocksConfig';
import { vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import { HomeScreenOverlayWrapper } from './components/HomeScreenOverlayWrapper';

import type { HomeBlock, HomeViewProps } from './Home.view-props.types';

export function HomeView({
  vm,
  copy,
  headerCopy,
  searchQuery,
  onChangeSearchQuery,
  onSubmitSearchQuery,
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
  appHeaderRightActions,
  recommendationsFavorite,
  featuredMarketingPlaceholder,
}: HomeViewProps) {
  const insets = useSafeAreaInsets();

  const blocks = React.useMemo(
    () => getVisibleHomeBlockKinds().map((kind) => ({ kind, id: HOME_BLOCK_IDS[kind] })) as HomeBlock[],
    []
  );

  const dynamicStyles = React.useMemo(
    () =>
      StyleSheet.create({
        footerSpacer: { height: insets.bottom + vs(30) },
        shell: {
          flex: 1,
        },
        content: {
          flex: 1,
          position: 'relative' as const,
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [insets.bottom]
  );

  const renderers = React.useMemo(
    () =>
      createHomeBlocksRenderers({
        vm,
        status,
        onPressCategory,
        onPressItem,
        recommendationsFavorite,
        featuredMarketingPlaceholder,
      }),
    [onPressCategory, onPressItem, recommendationsFavorite, status, vm]
  );

  const overlayMode = buildHomeOverlayMode({ isAllEmpty, isInitialLoading, isRefreshing });

  return (
    <>
      <AppHeader
        mode='search'
        title={headerCopy.searchTitle}
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        testID='home-app-header'
        searchQuery={searchQuery}
        onChangeSearchQuery={onChangeSearchQuery}
        onSubmitSearchQuery={onSubmitSearchQuery}
        searchPlaceholder={headerCopy.searchPlaceholder}
        searchInputTestID='home-search-input'
        searchMenuButtonTestID='home-search-menu'
        onPressSearchMenu={onPressSearchMenu}
        rightActions={appHeaderRightActions}
      />
      <View style={dynamicStyles.content}>
        <HomeScreenOverlayWrapper
          mode={overlayMode}
          copy={copy}
          onRetry={onRetryAll}
        >
          <BlocksSectionList
            testID='home-main-section-list'
            blocks={blocks}
            useFlatListMode
            contentContainerStyle={styles.listContent}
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
                <View style={dynamicStyles.footerSpacer} />
              </View>
            }
          />
        </HomeScreenOverlayWrapper>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: vs(18),
  },
  footerWrap: {
    flex: 1,
  },
});

