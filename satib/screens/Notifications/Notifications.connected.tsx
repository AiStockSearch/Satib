import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import {
  useDismissNotificationMutation,
  useMarkNotificationReadMutation,
  useNotificationFeedQuery,
  useReadAllNotificationsMutation,
} from '@/api/notification';
import { ActionModal } from '@/components/Modal/ActionModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { applyNotificationActionResolution } from '@/core/notifications/applyNotificationActionResolution';
import { clearPushStagingStore } from '@/core/notifications/pushNotificationStaging';
import { resolveNotificationActionUrl } from '@/core/notifications/resolveNotificationActionUrl';
import type { AppRestyleTheme } from '@/theme';
import { NotificationsView } from './Notifications.screen';
import type { NotificationsViewProps } from './Notifications.types';
import { useNotificationsFeedSections } from './hooks/useNotificationsFeedSections';
import { useNotificationsSelection } from './hooks/useNotificationsSelection';
import { StyleSheet, View } from 'react-native';

export const NotificationsScreen = memo(function NotificationsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const screenBg = colors.settingsScreenCanvas;

  const copy = useMemo(
    () => ({
      headerTitle: i18n._(t`Уведомления`),
      emptyTitle: i18n._(t`Уведомления пусты`),
      emptySubtitle: i18n._(t`Уведомления появятся здесь после их прочтения`),
      initialLoadingTitle: i18n._(t`Загрузка...`),
      initialLoadingSubtitle: i18n._(t`Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения`),
      readAllLabel: i18n._(t`Прочитать всё`),
      hideLabel: i18n._(t`Скрыть`),
      closeLabel: i18n._(t`Закрыть`),
      goActionLabel: i18n._(t`Перейти`),
      sectionLabels: {
        today: i18n._(t`Сегодня`),
        yesterday: i18n._(t`Вчера`),
        earlier: i18n._(t`Ранее`),
      },
    }),
    [i18n]
  );

  const feedQuery = useNotificationFeedQuery({ limit: 20, onlyUnread: false });
  const refetch = feedQuery.refetch;
  const fetchNextPage = feedQuery.fetchNextPage;
  const hasNextPage = feedQuery.hasNextPage;
  const isFetchingNextPage = feedQuery.isFetchingNextPage;
  const isRefreshing = feedQuery.isRefetching;
  const isInitialLoading = feedQuery.isLoading && !feedQuery.data;

  const sections = useNotificationsFeedSections({
    pages: feedQuery.data?.pages,
    colors,
    labels: copy.sectionLabels,
  });

  const markReadMutation = useMarkNotificationReadMutation({ limit: 20, onlyUnread: false });
  const dismissMutation = useDismissNotificationMutation({ limit: 20, onlyUnread: false });
  const readAllMutation = useReadAllNotificationsMutation({ limit: 20, onlyUnread: false });

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Home as never);
  }, [navigation]);

  const { selected, modalVisible, onPressNotification, hideModal, onDismissSelected } = useNotificationsSelection({
    sections,
    markRead: (id) => markReadMutation.mutate(id),
    dismiss: (id, onSettled) => dismissMutation.mutate(id, { onSettled }),
  });

  const onReadAll = useCallback(() => {
    readAllMutation.mutate();
  }, [readAllMutation]);

  const selectedActionResolution = useMemo(
    () =>
      selected?.actionUrl?.trim()
        ? resolveNotificationActionUrl(selected.actionUrl)
        : { kind: 'none' as const },
    [selected?.actionUrl],
  );

  const onPressResolvedActionUrl = useCallback(() => {
    const url = selected?.actionUrl?.trim();
    if (!url) return;
    const resolution = resolveNotificationActionUrl(url);
    hideModal();
    applyNotificationActionResolution(resolution);
  }, [hideModal, selected?.actionUrl]);

  const actionTertiaryLabel =
    selectedActionResolution.kind !== 'none'
      ? (selected?.actionLabel?.trim() || copy.goActionLabel)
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
      isRefreshing,
      onRefresh,
      copy,
      onReadAll,
      ...copy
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
      isRefreshing,
      onRefresh,
      onReadAll,
    ]
  );

  return (
    <View style={[styles.container, { backgroundColor: screenBg }]}>
      <NotificationsView {...viewProps} />
      <ActionModal
        visible={modalVisible}
        title={selected?.title ?? ''}
        description={selected?.message ?? ''}
        primaryLabel={copy.hideLabel}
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
