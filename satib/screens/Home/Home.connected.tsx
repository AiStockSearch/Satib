import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { AppStackParamList } from '@/navigation/types';
import { useNotificationUnreadCountQuery, notificationUnreadCountQueryKey } from '@/api/notification';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useQueryClient } from '@tanstack/react-query';
import { APP_ROUTER } from '@/constants/ROUTER';
import { HomeView } from './Home.screen';
import { useHomeBackendViewModel, useHomeHeaderActions, useHomeNavigationHandlers } from './hooks';

type Props = NativeStackScreenProps<AppStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const qc = useQueryClient();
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
  } = useHomeBackendViewModel();
  // хендлеры нажатий
  const { onPressItem, onPressCategory, onPressNotifications } = useHomeNavigationHandlers(
    navigation.navigate as (screen: string, params?: unknown) => void
  );
  // действия в правой части хедера
  const appHeaderRightActions = useHomeHeaderActions({
    unreadCount: unreadQuery.data?.count ?? 0,
    onPressNotifications,
  });

  // чтобы обновлять количество непрочитанных уведомлений
  useEventBusListener('notifications:invalidate', () => {
    void qc.invalidateQueries({ queryKey: notificationUnreadCountQueryKey() });
  });

  return (
    <HomeView
      vm={vm}
      copy={{
        initialLoadingTitle: i18n._(t`Загрузка...`),
        initialLoadingSubtitle: i18n._(
          t`Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения`
        ),
        emptyTitle: i18n._(t`Добавьте объявление`),
        emptySubtitle: i18n._(t`Новые объявления появятся позже в этом разделе после модерации и утверждения`),
      }}
      isInitialLoading={isInitialLoading}
      isRefreshing={!isInitialLoading && isFetching}
      isAllEmpty={isAllEmpty}
      status={status}
      canLoadMoreRecommendations={canLoadMoreRecommendations}
      onLoadMoreRecommendations={onLoadMoreRecommendations}
      onRetryAll={onRetryAll}
      onPressItem={onPressItem}
      onPressCategory={onPressCategory}
      appHeaderRightActions={appHeaderRightActions}
      onPressNotifications={onPressNotifications}
      onPressSearchMenu={() => navigation.navigate(APP_ROUTER.CategoryFilters as never)}
    />
  );
}

