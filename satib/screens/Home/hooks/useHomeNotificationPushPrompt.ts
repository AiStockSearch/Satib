import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useMemo, useState } from 'react';

import { useMarkNotificationReadMutation, useNotificationFeedQuery } from '@/api/notification';
import type { NotificationDto, NotificationFeedResponseDto } from '@/api/notification/notification.types';
import {
  acknowledgeNotificationPrompt,
  readPushStagingState,
  type PushStagingItem,
} from '@/core/notifications/pushNotificationStaging';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { HomeStackParamList } from '@/navigation/types';

type HomeFeedNavigation = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>['navigation'];

export type HomeNotificationPushPromptCopy = {
  fallbackTitle: string;
  fallbackDescription: string;
  loadingTitle: string;
  loadingDescription: string;
  primaryLabel: string;
  secondaryLabel: string;
};

function findInPages(pages: NotificationFeedResponseDto[] | undefined, id: string): NotificationDto | undefined {
  if (!pages) return undefined;
  for (const page of pages) {
    const hit = page.items?.find((x) => x.id === id);
    if (hit) return hit;
  }
  return undefined;
}

export function useHomeNotificationPushPrompt(navigation: HomeFeedNavigation, copy: HomeNotificationPushPromptCopy) {
  const { isSignedIn } = useAuth();
  const [visible, setVisible] = useState(false);
  const [head, setHead] = useState<PushStagingItem | null>(null);

  const feedQuery = useNotificationFeedQuery({ limit: 20, onlyUnread: false }, { enabled: isSignedIn && visible });

  const markRead = useMarkNotificationReadMutation({ limit: 20, onlyUnread: false });

  const refresh = useCallback(() => {
    if (!isSignedIn) {
      setVisible(false);
      setHead(null);
      return;
    }
    const st = readPushStagingState();
    if (st?.promptPending && st.items[0]) {
      setHead(st.items[0]);
      setVisible(true);
      return;
    }
    setVisible(false);
    setHead(null);
  }, [isSignedIn]);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  useEventBusListener('notifications:invalidate', () => {
    if (isSignedIn) {
      queueMicrotask(refresh);
    }
  });

  const feedMatch = useMemo(() => {
    if (!head) return undefined;
    return findInPages(feedQuery.data?.pages, head.id);
  }, [feedQuery.data?.pages, head]);

  const modalTitle = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.title) return feedMatch.ui.title;
    if (head.title) return head.title;
    if (feedQuery.isFetching) return copy.loadingTitle;
    return copy.fallbackTitle;
  }, [copy.fallbackTitle, copy.loadingTitle, feedMatch?.ui?.title, feedQuery.isFetching, head]);

  const modalDescription = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.message) return feedMatch.ui.message;
    if (head.body) return head.body;
    if (feedQuery.isFetching) return copy.loadingDescription;
    return copy.fallbackDescription;
  }, [copy.fallbackDescription, copy.loadingDescription, feedMatch?.ui?.message, feedQuery.isFetching, head]);

  const closePrompt = useCallback(() => {
    acknowledgeNotificationPrompt();
    setVisible(false);
    setHead(null);
  }, []);

  const onPrimaryPress = useCallback(() => {
    if (!head) return;
    markRead.mutate(head.id, {
      onSettled: () => {
        closePrompt();
        navigation.navigate(APP_ROUTER.Notifications as never);
      },
    });
  }, [closePrompt, head, markRead, navigation]);

  const onSecondaryPress = useCallback(() => {
    closePrompt();
  }, [closePrompt]);

  return {
    modalVisible: visible && !!head,
    modalTitle,
    modalDescription,
    primaryLabel: copy.primaryLabel,
    secondaryLabel: copy.secondaryLabel,
    onPrimaryPress,
    onSecondaryPress,
  };
}
