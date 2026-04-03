import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { StyleSheet, View } from 'react-native';

import type { HomeStackParamList } from '@/navigation/types';
import { useNotificationUnreadCountQuery, notificationUnreadCountQueryKey } from '@/api/notification';
import { PushNotificationPromptModal } from '@/screens/Home/components/PushNotificationPromptModal';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useQueryClient } from '@tanstack/react-query';
import { APP_ROUTER } from '@/constants/ROUTER';
import { HomeView } from './Home.screen';
import {
  useHomeBackendViewModel,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
  useHomeNotificationPushPrompt,
} from './hooks';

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

  const pushPromptCopy = React.useMemo(
    () => ({
      fallbackTitle: i18n._(t`Новое уведомление`),
      fallbackDescription: i18n._(t`Откройте список уведомлений, чтобы увидеть детали.`),
      loadingTitle: i18n._(t`Загрузка…`),
      loadingDescription: i18n._(t`Получаем текст уведомления…`),
      primaryGoToMessage: i18n._(t`Перейти к сообщению`),
      secondaryLabel: i18n._(t`Закрыть`),
    }),
    [i18n]
  );

  const pushPrompt = useHomeNotificationPushPrompt(navigation, pushPromptCopy);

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
    <View style={styles.root}>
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
      <PushNotificationPromptModal
        visible={pushPrompt.modalVisible}
        title={pushPrompt.modalTitle}
        body={pushPrompt.modalBody}
        queueCurrent={pushPrompt.queueCurrent}
        queueTotal={pushPrompt.queueTotal}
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

const styles = StyleSheet.create({
  root: { flex: 1 },
});

