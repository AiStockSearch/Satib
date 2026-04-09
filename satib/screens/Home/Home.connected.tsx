import type { NavigationProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import type { AppStackParamList, HomeStackParamList } from '@/navigation/types';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { PushNotificationPromptModal } from '@/screens/Home/components/PushNotificationPromptModal';
import { navigateToHomeSearchOrFilters } from '@/navigation/navigateToHomeSearchOrFilters';
import { navigateToNotifications } from '@/navigation/navigateToNotifications';
import { navigateToMenuHome } from '@/navigation/navigateToMenuHome';
import { HomeView } from './Home.screen';
import {
  useHomeBackendViewModel,
  useHomeCustomText,
  useHomeHeaderActions,
  useHomeNavigationHandlers,
  useHomeNotificationPushPrompt,
} from './hooks';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>;

export function HomeScreen({ navigation }: Props) {
  const appNavigation = useNavigation<NavigationProp<AppStackParamList>>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const customText = useHomeCustomText();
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
  // хендлеры нажатий
  const { onPressItem, onPressCategory, onPressNotifications } = useHomeNavigationHandlers(
    navigation,
    appNavigation
  );

  const onPressMenu = React.useCallback(() => {
    navigateToMenuHome(appNavigation);
  }, [appNavigation]);

  // действия в правой части хедера
  const appHeaderRightActions = useHomeHeaderActions({
    unreadCount: unreadQuery.data?.count ?? 0,
    onPressMenu,
    onPressNotifications,
  });

  const onNavigateToNotifications = React.useCallback(() => {
    navigateToNotifications(appNavigation);
  }, [appNavigation]);

  const pushPrompt = useHomeNotificationPushPrompt({
    copy: customText.pushPromptCopy,
    onNavigateToNotifications,
  });

  const onPressSearchMenu = React.useCallback(() => {
    navigateToHomeSearchOrFilters(navigation);
  }, [navigation]);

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
        onPressItem={onPressItem}
        onPressCategory={onPressCategory}
        appHeaderRightActions={appHeaderRightActions}
        onPressSearchMenu={onPressSearchMenu}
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

const styles = StyleSheet.create({
  root: { flex: 1 },
});

