import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { AppRestyleTheme } from '@/theme';
import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { BlocksSectionList } from '@/components/Organisms/BlocksSectionList';
import { ScreenOverlayState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';
import { AppHeader } from '@/wrapper/AppHeader';
import { buildHomeOverlayMode } from '@/components/Organisms/ScreenOverlayState';
import { createHomeBlocksRenderers } from './components/HomeBlocksRenderers';
import { HOME_BLOCK_IDS, getVisibleHomeBlockKinds } from '@/screens/Home/homeBlocksConfig';
import { vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';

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
  const { colors } = useTheme<AppRestyleTheme>();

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
          backgroundColor: colorsConstants.mainColor.background,
        },
        content: {
          flex: 1,
          position: 'relative' as const,
          backgroundColor: colorsConstants.mainColor.background,
        },
      }),
    [colors.backgroundSurface, insets.bottom]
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

  const overlayMode: ScreenOverlayMode = buildHomeOverlayMode({ isAllEmpty, isInitialLoading, isRefreshing });

  return (
    <View style={[styles.container, dynamicStyles.shell]} testID='home-screen'>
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
        <ScreenOverlayState
          mode={overlayMode}
          copy={copy}
          onRetry={onRetryAll}
          overlayBackgroundColor={colors.backgroundSurface}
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
        </ScreenOverlayState>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: vs(28),
  },
  footerWrap: {
    flex: 1,
  },
});

