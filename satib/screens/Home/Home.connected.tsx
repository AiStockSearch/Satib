import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { HomeStackParamList } from '@/navigation/types';
import { useNotificationUnreadCountQuery, notificationUnreadCountQueryKey } from '@/api/notification';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useQueryClient } from '@tanstack/react-query';
import { APP_ROUTER } from '@/constants/ROUTER';
import { HomeView } from './Home.screen';
import { useHomeBackendViewModel, useHomeHeaderActions, useHomeNavigationHandlers } from './hooks';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>;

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
    const state = qc.getQueryState?.(notificationUnreadCountQueryKey());
    // Защита от refetch-loop/лишнего invalidate: если запрос уже в полёте — не дергаем ещё раз.
    if (state?.fetchStatus === 'fetching') return;
    void qc.invalidateQueries({ queryKey: notificationUnreadCountQueryKey() });
  });

  const onPressSearchMenu = React.useCallback(() => {
    // Preferred route (when/if появляется выделенный экран поиска в Home-стеке).
    // Пока — безопасная деградация на фильтры.
    const state = (navigation as any)?.getState?.() as { routeNames?: string[] } | undefined;
    const routeNames = Array.isArray(state?.routeNames) ? state?.routeNames : [];
    const preferredSearchRoute = 'Search';

    if (routeNames.includes(preferredSearchRoute)) {
      navigation.navigate(preferredSearchRoute as never);
      return;
    }

    navigation.navigate(APP_ROUTER.CategoryFilters as never);
  }, [navigation]);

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
      onPressSearchMenu={onPressSearchMenu}
    />
  );
}

