import type { NavigationProp } from '@react-navigation/native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNotificationUnreadCountQuery } from '@/api/notification';
import { PushNotificationPromptModal } from '@/components/Modal';
import { uiLogInfo } from '@/core/logger';
import { withRuntimeSafeScreen } from '@/core/runtime';
import { useHomeRecommendationsFavoriteControls } from '@/features/favorites';
import { navigateToMenuHome } from '@/navigation/navigate/navigateToMenuHome';
import { navigateToNotifications } from '@/navigation/navigate/navigateToNotifications';
import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { HOME_FEATURED_MARKETING_PLACEHOLDER_ID } from '@/screens/Home/constants/homeFeaturedMarketingPlaceholder';

import { useHomeSearchEffect } from '../HomeSubcategories/HomeSubcategories.connected';
import { HomeView } from './Home.screen';
import type { HomeSectionItem } from './Home.types';
import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
  useHomeNotificationPushPrompt,
} from './hooks';
import { buildHomePerfEvent } from './perf/homePerfEvents';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useAuth } from '@/navigation/auth/AuthContext';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>;

function HomeScreenBase({ navigation, route }: Props) {
  void route;
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const { isSignedIn } = useAuth();

  const perfRunIdRef = React.useRef(`home-run-${Date.now()}`);
  const perfSessionIdRef = React.useRef(`home-session-${Date.now()}`);
  const mountStartMsRef = React.useRef(Date.now());
  const hasLoggedFirstBlockReadyRef = React.useRef(false);
  const customText = useHomeCustomText();
  const { searchQuery,
    navigateToHomeSearch,
    setSearchQuery } = useHomeSearchEffect(undefined, undefined);

  const { showBottomTabs } = useBottomTabsVisibility();

  useFocusEffect(
    useCallback(() => {
      showBottomTabs();
    }, [showBottomTabs])
  );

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

  // запрос на количество непрочитанных уведомлений
  const unreadQuery = useNotificationUnreadCountQuery();

  // хендлеры нажатий
  const { onPressItem, onPressCategory, onPressNotifications } = useHomeNavigationHandlers(
    navigation,
    appNavigation,
    { isSignedIn }
  );

  // действия в правой части хедера
  const appHeaderRightActions = useHomeHeaderActions({
    unreadCount: unreadQuery.data?.count ?? 0,
    onPressNotifications,
  });

  const onPressMenu = React.useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'home.search.menu.open',
      screen: 'Home',
      target: 'SearchMenu',
    });
    navigateToMenuHome(appNavigation);
  }, [appNavigation]);

  const onNavigateToNotifications = React.useCallback(() => {
    navigateToNotifications(appNavigation, { isSignedIn });
  }, [appNavigation, isSignedIn]);

  const pushPrompt = useHomeNotificationPushPrompt({
    copy: customText.pushPromptCopy,
    onNavigateToNotifications,
  });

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

  const recommendationsFavorite = useHomeRecommendationsFavoriteControls({
    addFavoriteA11yLabel: customText.favoritesChrome.addFavoriteAccessibilityLabel,
    removeFavoriteA11yLabel: customText.favoritesChrome.removeFavoriteAccessibilityLabel,
    favoriteToggleAnalytics: { screen: 'Home', target: 'FavoriteButton' },
  });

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

  return (
    <>
      <HomeView
        vm={vm}
        headerCopy={customText.headerCopy}
        searchQuery={searchQuery ?? ''}
        onSubmitSearchQuery={navigateToHomeSearch}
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
    </>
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
