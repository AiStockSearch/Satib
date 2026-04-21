import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  useDismissNotificationMutation,
  useMarkNotificationReadMutation,
  useNotificationFeedQuery,
  useReadAllNotificationsMutation,
} from '@/api/notification';
import { ActionModal } from '@/components/Modal/ActionModal';
import { applyNotificationActionResolution } from '@/core/notifications/applyNotificationActionResolution';
import { clearPushStagingStore } from '@/core/notifications/pushNotificationStaging';
import { resolveNotificationActionUrl } from '@/core/notifications/resolveNotificationActionUrl';
import { uiLogInfo } from '@/core/logger';
import { navigateToHomeFeed } from '@/navigation/navigate/navigateToHomeFeed';
import type { AppStackParamList } from '@/navigation/types';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AppRestyleTheme } from '@/theme';
import { NotificationsView } from './Notifications.screen';
import type { NotificationsViewProps } from './Notifications.types';
import { useNotificationsFeedSections } from './hooks/useNotificationsFeedSections';
import { useNotificationsScreenCopy } from './hooks/useNotificationsScreenCopy';
import { useNotificationsSelection } from './hooks/useNotificationsSelection';
import { StyleSheet, View } from 'react-native';
import { computeNotificationTimeParts } from './utils/notificationFeedVm';

export const NotificationsScreen = memo(function NotificationsScreen() {
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { isSignedIn } = useAuth();

  const screenBg = colors.settingsScreenCanvas;
  const stylesDynamic = useMemo(
    () =>
      StyleSheet.create({
        containerBg: {
          backgroundColor: screenBg,
        },
      }),
    [screenBg]
  );

  const copy = useNotificationsScreenCopy();

  const feedQuery = useNotificationFeedQuery({ limit: 20, onlyUnread: false });
  const refetch = feedQuery.refetch;
  const fetchNextPage = feedQuery.fetchNextPage;
  const hasNextPage = feedQuery.hasNextPage;
  const isFetchingNextPage = feedQuery.isFetchingNextPage;
  const isRefreshing = feedQuery.isRefetching;
  const isInitialLoading = feedQuery.isLoading && !feedQuery.data;
  const isFeedError = Boolean(feedQuery.isError && !feedQuery.data);

  const formatTime = useCallback(
    (createdAt: string, now: Date) => {
      const parts = computeNotificationTimeParts(createdAt, now);
      if (parts.kind === 'minutesAgo') return copy.timeAgoMinutes(parts.minutes);
      if (parts.kind === 'hoursAgo') return copy.timeAgoHours(parts.hours);
      if (parts.kind === 'date') return parts.value;
      return '';
    },
    [copy]
  );

  const sections = useNotificationsFeedSections({
    pages: feedQuery.data?.pages,
    colors,
    labels: copy.sectionLabels,
    formatTime,
    fallbackTitle: copy.fallbackNotificationTitle,
  });

  const markReadMutation = useMarkNotificationReadMutation({ limit: 20, onlyUnread: false });
  const dismissMutation = useDismissNotificationMutation({ limit: 20, onlyUnread: false });
  const readAllMutation = useReadAllNotificationsMutation({ limit: 20, onlyUnread: false });

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'notifications.back.press',
      screen: 'Notifications',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigateToHomeFeed(navigation.navigate);
  }, [navigation]);

  const { selected, modalVisible, onPressNotification, hideModal, onDismissSelected } =
    useNotificationsSelection({
      sections,
      markRead: (id) => markReadMutation.mutate(id),
      dismiss: (id, onSettled) => dismissMutation.mutate(id, { onSettled }),
    });

  const onReadAll = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'notifications.read_all.press',
      screen: 'Notifications',
      target: 'ReadAllButton',
    });
    readAllMutation.mutate();
  }, [readAllMutation]);

  const selectedActionResolution = useMemo(
    () =>
      selected?.actionUrl?.trim()
        ? resolveNotificationActionUrl(selected.actionUrl)
        : { kind: 'none' as const },
    [selected?.actionUrl]
  );

  const onPressResolvedActionUrl = useCallback(() => {
    const url = selected?.actionUrl?.trim();
    if (!url) return;
    uiLogInfo('ui.action', {
      actionId: 'notifications.action_url.press',
      screen: 'Notifications',
      target: 'ActionModalTertiary',
      url,
    });
    const resolution = resolveNotificationActionUrl(url);
    hideModal();
    applyNotificationActionResolution(resolution, { isSignedIn });
  }, [hideModal, isSignedIn, selected?.actionUrl]);

  const actionTertiaryLabel =
    selectedActionResolution.kind !== 'none'
      ? selected?.actionLabel?.trim() || copy.goActionLabel
      : undefined;

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const onRefresh = useCallback(() => void refetch(), [refetch]);

  useFocusEffect(
    useCallback(() => {
      clearPushStagingStore();
    }, [])
  );

  const viewProps = useMemo<NotificationsViewProps>(
    () => ({
      screenBg,
      sections,
      onPressBack,
      bottomInset: insets.bottom,
      onPressNotification,
      onEndReached,
      isInitialLoading,
      isFeedError,
      isRefreshing,
      onRefresh,
      copy,
      onReadAll,
    }),
    [
      copy,
      screenBg,
      sections,
      onPressBack,
      insets.bottom,
      onPressNotification,
      onEndReached,
      isInitialLoading,
      isFeedError,
      isRefreshing,
      onRefresh,
      onReadAll,
    ]
  );

  return (
    <View style={[styles.container, stylesDynamic.containerBg]}>
      <NotificationsView {...viewProps} />
      <ActionModal
        visible={modalVisible}
        title={selected?.title ?? ''}
        description={selected?.message ?? ''}
        secondaryLabel={copy.closeLabel}
        onPrimaryPress={onDismissSelected}
        onSecondaryPress={hideModal}
        tertiaryLabel={actionTertiaryLabel}
        onTertiaryPress={actionTertiaryLabel ? onPressResolvedActionUrl : undefined}
        testIDPrefix='notification-details-modal'
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
