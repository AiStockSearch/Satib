import type { NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNotificationUnreadCountQuery } from '@/api/notification';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { uiLogInfo } from '@/core/logger';
import { withRuntimeSafeScreen } from '@/core/runtime';
import { useFavoriteCommands } from '@/features/favorites';
import { PushNotificationPromptModal } from '@/components/Modal';
import { navigateToMenuHome } from '@/navigation/navigateToMenuHome';
import { navigateToNotifications } from '@/navigation/navigateToNotifications';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { HOME_FEATURED_MARKETING_PLACEHOLDER_ID } from '@/screens/Home/constants/homeFeaturedMarketingPlaceholder';

import { HomeView } from './Home.screen';
import type { HomeSectionItem } from './Home.types';
import type { HomeRecommendationsFavoriteControls } from './Home.view-props.types';
import { buildHomePerfEvent } from './perf/homePerfEvents';
import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
  useHomeNotificationPushPrompt,
} from './hooks';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>;

function HomeScreenBase({ navigation, route }: Props) {
  void route;
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const perfRunIdRef = React.useRef(`home-run-${Date.now()}`);
  const perfSessionIdRef = React.useRef(`home-session-${Date.now()}`);
  const mountStartMsRef = React.useRef(Date.now());
  const hasLoggedFirstBlockReadyRef = React.useRef(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const customText = useHomeCustomText();
  const { state: famousState } = useFamous();
  const { toggleFavoriteFromListingCard } = useFavoriteCommands();
  // запрос на количество непрочитанных уведомлений
  const unreadQuery = useNotificationUnreadCountQuery();
  const {
    vm,
    isInitialLoading,
    isFetching,
    isAllEmpty,
    status,
    canLoadMoreRecommendations,
    onLoadMoreRecommendations,
    onRetryAll,
  } = useHomeBackendViewModel({ vmCopy: customText.vmCopy, adsCopy: customText.adsCopy });

  React.useEffect(() => {
    uiLogInfo(
      'home.perf',
      buildHomePerfEvent({
        event: 'home.perf.mount_start',
        scenario: 'cold_entry',
        runId: perfRunIdRef.current,
        sessionId: perfSessionIdRef.current,
        deviceClass: 'android_emulator',
        buildType: __DEV__ ? 'debug' : 'release',
        networkProfile: 'wifi',
        durationMs: 0,
      })
    );
  }, []);

  React.useEffect(() => {
    if (hasLoggedFirstBlockReadyRef.current) {
      return;
    }
    if (isInitialLoading || isAllEmpty) {
      return;
    }

    hasLoggedFirstBlockReadyRef.current = true;
    uiLogInfo(
      'home.perf',
      buildHomePerfEvent({
        event: 'home.perf.first_block_ready',
        scenario: 'cold_entry',
        runId: perfRunIdRef.current,
        sessionId: perfSessionIdRef.current,
        deviceClass: 'android_emulator',
        buildType: __DEV__ ? 'debug' : 'release',
        networkProfile: 'wifi',
        durationMs: Date.now() - mountStartMsRef.current,
      })
    );
  }, [isAllEmpty, isInitialLoading]);

  // хендлеры нажатий
  const { onPressItem, onPressCategory, onPressNotifications } = useHomeNavigationHandlers(
    navigation,
    appNavigation
  );

  const featuredMarketingPlaceholder = useMemo<HomeSectionItem>(
    () => ({
      id: HOME_FEATURED_MARKETING_PLACEHOLDER_ID,
      listRowKey: 'home-featured-marketing-placeholder',
      title: customText.featuredMarketingPlaceholder.title,
      subtitle: '',
      priceText: '',
      badge: customText.featuredMarketingPlaceholder.badgeLabel,
    }),
    [customText.featuredMarketingPlaceholder]
  );

  const onPressHomeCard = useCallback(
    (item: HomeSectionItem) => {
      uiLogInfo('ui.action', {
        actionId: 'home.offer.open',
        screen: 'Home',
        target: 'HomeOfferCard',
        itemId: item.id,
      });
      if (item.id === HOME_FEATURED_MARKETING_PLACEHOLDER_ID) {
        navigateToMenuHome(appNavigation);
        return;
      }
      onPressItem(item);
    },
    [appNavigation, onPressItem]
  );

  const pinnedPaymosIdSet = useMemo(
    () => new Set(famousState.pinnedPaymosIds.map((id) => id.trim())),
    [famousState.pinnedPaymosIds]
  );

  const recommendationsFavorite = useMemo<HomeRecommendationsFavoriteControls>(
    () => ({
      isPinned: (adId: string) => pinnedPaymosIdSet.has(adId.trim()),
      onToggle: (sectionItem: HomeSectionItem) => {
        const id = sectionItem.id.trim();
        if (!id.length) return;
        uiLogInfo('ui.action', {
          actionId: 'home.favorite.toggle',
          screen: 'Home',
          target: 'FavoriteButton',
          itemId: id,
        });
        toggleFavoriteFromListingCard(sectionItem);
      },
      addFavoriteA11yLabel: customText.favoritesChrome.addFavoriteAccessibilityLabel,
      removeFavoriteA11yLabel: customText.favoritesChrome.removeFavoriteAccessibilityLabel,
      pinnedListSignature: famousState.pinnedPaymosIds.join(','),
    }),
    [
      customText.favoritesChrome.addFavoriteAccessibilityLabel,
      customText.favoritesChrome.removeFavoriteAccessibilityLabel,
      toggleFavoriteFromListingCard,
      pinnedPaymosIdSet,
      famousState.pinnedPaymosIds,
    ]
  );

  const onPressMenu = React.useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'home.search.menu.open',
      screen: 'Home',
      target: 'SearchMenu',
    });
    navigateToMenuHome(appNavigation);
  }, [appNavigation]);

  // действия в правой части хедера
  const appHeaderRightActions = useHomeHeaderActions({
    unreadCount: unreadQuery.data?.count ?? 0,
    onPressNotifications,
  });

  const onNavigateToNotifications = React.useCallback(() => {
    navigateToNotifications(appNavigation);
  }, [appNavigation]);

  const pushPrompt = useHomeNotificationPushPrompt({
    copy: customText.pushPromptCopy,
    onNavigateToNotifications,
  });

  return (
    <View style={styles.root}>
      <HomeView
        vm={vm}
        headerCopy={customText.headerCopy}
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        copy={customText.screenCopy}
        isInitialLoading={isInitialLoading}
        isRefreshing={!isInitialLoading && isFetching}
        isAllEmpty={isAllEmpty}
        status={status}
        canLoadMoreRecommendations={canLoadMoreRecommendations}
        onLoadMoreRecommendations={onLoadMoreRecommendations}
        onRetryAll={onRetryAll}
        onPressItem={onPressHomeCard}
        onPressCategory={onPressCategory}
        appHeaderRightActions={appHeaderRightActions}
        onPressSearchMenu={onPressMenu}
        recommendationsFavorite={recommendationsFavorite}
        featuredMarketingPlaceholder={featuredMarketingPlaceholder}
      />
      <PushNotificationPromptModal
        visible={pushPrompt.modalVisible}
        title={pushPrompt.modalTitle}
        body={pushPrompt.modalBody}
        a11yCopy={customText.pushPromptA11yCopy}
        queueCurrent={pushPrompt.queueCurrent}
        queueTotal={pushPrompt.queueTotal}
        pagerDots={pushPrompt.pagerDots ?? undefined}
        bodyPreviewSeen={pushPrompt.bodyPreviewSeen}
        onQueuePrev={pushPrompt.onQueuePrev}
        onQueueNext={pushPrompt.onQueueNext}
        primaryLabel={pushPrompt.primaryLabel}
        secondaryLabel={pushPrompt.secondaryLabel}
        onPrimaryPress={pushPrompt.onPrimaryPress}
        onSecondaryPress={pushPrompt.onSecondaryPress}
        primaryLoading={pushPrompt.primaryLoading}
        testIDPrefix='home-push-notification-prompt'
      />
    </View>
  );
}

function HomeScreenInner({ navigation, route }: Props) {
  return <HomeScreenBase navigation={navigation} route={route} />;
}

const HomeScreenGuarded = withRuntimeSafeScreen(HomeScreenInner, {
  screenName: 'Home',
  showAlert: true,
  fallbackTitle: 'Home runtime crash',
  alertTitle: 'Home runtime crash',
  alertOkLabel: 'OK',
});

export { HomeScreenGuarded as HomeScreen };
export default HomeScreenGuarded;

const styles = StyleSheet.create({
  root: { flex: 1 },
});
