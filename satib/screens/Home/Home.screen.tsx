import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { vs } from 'react-native-size-matters';

import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { BlocksSectionList } from '@/components/Organisms/BlocksSectionList';
import { ScreenOverlayState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';
import { AppHeader } from '@/wrapper/AppHeader';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import type { HomeCategory, HomeSectionItem, HomeViewModel } from './Home.types';
import { buildHomeOverlayMode } from '@/screens/Home/hooks/buildHomeOverlayMode';
import { createHomeBlocksRenderers } from './components/HomeBlocksRenderers';
import type { BlocksStatusMap } from '@/components/Organisms/ResilientBlockShell';
import { HOME_BLOCK_IDS, HOME_BLOCK_KINDS, type HomeBlockKind } from '@/screens/Home/homeBlocksConfig';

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
  status: BlocksStatusMap<HomeBlockKind>;
  onPressItem: (item: HomeSectionItem) => void;
  onPressCategory: (category: HomeCategory) => void;
  appHeaderRightActions: AppHeaderAction[];
};

type HomeBlock = {
  id: string;
  kind: HomeBlockKind;
};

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
  appHeaderRightActions,
}: HomeViewProps) {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = React.useState('');

  const blocks = React.useMemo(
    () => HOME_BLOCK_KINDS.map((kind) => ({ kind, id: HOME_BLOCK_IDS[kind] })) as HomeBlock[],
    []
  );

  const footerStyles = React.useMemo(
    () => ({
      height: insets.bottom + vs(30),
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
      }),
    [onPressCategory, onPressItem, status, vm]
  );

  const overlayMode: ScreenOverlayMode = buildHomeOverlayMode({ isAllEmpty, isInitialLoading, isRefreshing });

  return (
    <View style={styles.container} testID='home-screen'>
      <AppHeader
          mode='search'
          variant='light'
          title='Поиск'
          testID='home-app-header'
          searchQuery={searchQuery}
          onChangeSearchQuery={(value: string) => setSearchQuery(value)}
          searchPlaceholder='Поиск...'
          searchInputTestID='home-search-input'
          searchMenuButtonTestID='home-search-menu'
          onPressSearchMenu={onPressSearchMenu}
          rightActions={appHeaderRightActions}
        />
      <View style={styles.content}>
      <ScreenOverlayState mode={overlayMode} copy={copy} onRetry={onRetryAll} >
        <BlocksSectionList
          testID='home-main-section-list'
          blocks={blocks}
          contentContainerStyle={styles.listContent}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          windowSize={5}
          renderers={renderers}
          listFooter={
            <View style={styles.footerWrap}>
              <HomeRecommendationsLoadMore
                visible={canLoadMoreRecommendations && !status.recommendations.isError && !status.recommendations.isEmpty}
                onPress={onLoadMoreRecommendations}
              />
              <View style={footerStyles} />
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
  content: {
    flex: 1,
    position: 'relative',
  },
  listContent: {
    paddingBottom: 28,
  },
  footerWrap: {
    flex: 1,
  },
});

