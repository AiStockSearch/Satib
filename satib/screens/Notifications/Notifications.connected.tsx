import React, { memo, useCallback, useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ActionModal } from '@/components/Modal/ActionModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useNotificationFeedQuery, useReadAllNotificationsMutation, useDismissNotificationMutation, useMarkNotificationReadMutation, notificationFeedQueryKey, notificationUnreadCountQueryKey } from '@/api/notification';
import type { AppRestyleTheme } from '@/theme';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useQueryClient } from '@tanstack/react-query';

import { NotificationsView } from './Notifications.screen';
import type { NotificationsViewProps } from './Notifications.types';
import { buildNotificationSections } from './utils/notificationFeedVm';

export const NotificationsScreen = memo(function NotificationsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const qc = useQueryClient();

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const screenBg = colors.settingsScreenCanvas;

  const headerTitle = i18n._(t`Уведомления`);

  const emptyTitle = i18n._(t`Нет уведомлений`);
  const readAllLabel = i18n._(t`Прочитать всё`);
  const hideLabel = i18n._(t`Скрыть`);
  const closeLabel = i18n._(t`Закрыть`);

  const feedQuery = useNotificationFeedQuery({ limit: 20, onlyUnread: false });

  const allItems = useMemo(() => {
    const pages = feedQuery.data?.pages ?? [];
    return pages.flatMap((p) => p.items ?? []);
  }, [feedQuery.data?.pages]);

  const sections = useMemo(
    () =>
      buildNotificationSections({
        items: allItems,
        colors,
        labels: {
          today: i18n._(t`Сегодня`),
          yesterday: i18n._(t`Вчера`),
          earlier: i18n._(t`Ранее`),
        },
      }),
    [allItems, colors, i18n]
  );

  const itemById = useMemo(() => {
    const map = new Map<string, { title: string; message: string; unread?: boolean }>();
    sections.forEach((s) => {
      s.data.forEach((item) => {
        map.set(item.id, { title: item.title, message: item.message, unread: item.unread });
      });
    });
    return map;
  }, [sections]);

  const selected = selectedId ? itemById.get(selectedId) : null;
  const modalVisible = Boolean(selectedId && selected);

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

  const onPressNotification = useCallback(
    (item: { id: string; unread?: boolean }) => {
      setSelectedId(item.id);
      if (item.unread) {
        markReadMutation.mutate(item.id);
      }
    },
    [markReadMutation]
  );

  const hideModal = useCallback(() => setSelectedId(null), []);

  const onDismissSelected = useCallback(() => {
    if (!selectedId) return;
    dismissMutation.mutate(selectedId, { onSettled: () => setSelectedId(null) });
  }, [dismissMutation, selectedId]);

  const onReadAll = useCallback(() => {
    readAllMutation.mutate();
  }, [readAllMutation]);

  const onEndReached = useCallback(() => {
    if (feedQuery.hasNextPage && !feedQuery.isFetchingNextPage) {
      void feedQuery.fetchNextPage();
    }
  }, [feedQuery]);

  useEventBusListener('notifications:invalidate', () => {
    void qc.invalidateQueries({ queryKey: notificationFeedQueryKey({ onlyUnread: false, limit: 20 }) });
    void qc.invalidateQueries({ queryKey: notificationUnreadCountQueryKey() });
  });

  const viewProps = useMemo<NotificationsViewProps>(
    () => ({
      screenBg,
      headerTitle,
      sections,
      onPressBack,
      bottomInset: insets.bottom,
      onPressNotification,
      onEndReached,
      isRefreshing: feedQuery.isRefetching,
      onRefresh: () => void feedQuery.refetch(),
      emptyTitle,
      readAllLabel,
      onReadAll,
    }),
    [
      screenBg,
      headerTitle,
      sections,
      onPressBack,
      insets.bottom,
      onPressNotification,
      onEndReached,
      feedQuery.isRefetching,
      feedQuery,
      emptyTitle,
      readAllLabel,
      onReadAll,
    ]
  );

  return (
    <>
      <NotificationsView {...viewProps} />
      <ActionModal
        visible={modalVisible}
        title={selected?.title ?? ''}
        description={selected?.message ?? ''}
        primaryLabel={hideLabel}
        secondaryLabel={closeLabel}
        onPrimaryPress={onDismissSelected}
        onSecondaryPress={hideModal}
        testIDPrefix='notification-details-modal'
      />
    </>
  );
});
