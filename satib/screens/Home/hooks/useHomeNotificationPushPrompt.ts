import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import axios from 'axios';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useMarkNotificationReadMutation, useNotificationFeedQuery } from '@/api/notification';
import type { NotificationDto, NotificationFeedResponseDto } from '@/api/notification/notification.types';
import {
  acknowledgeNotificationPrompt,
  readPushStagingState,
  removeStagingItemById,
  replaceStagingItems,
  type PushStagingItem,
} from '@/core/notifications/pushNotificationStaging';
import {
  collectNotificationIdsFromFeedPages,
  filterStagingItemsAgainstLoadedFeed,
} from '@/core/notifications/pushStagingReconcile';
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
  /** Один элемент в очереди: прочитать и перейти в ленту. */
  primaryGoToList: string;
  /** Несколько: прочитать текущее и показать следующее (E2). */
  primaryReadNext: string;
  secondaryLabel: string;
  formatQueueProgress: (current: number, total: number) => string;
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
  const batchTotalRef = useRef(0);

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

  useEffect(() => {
    if (!visible) {
      batchTotalRef.current = 0;
      return;
    }
    if (head && batchTotalRef.current === 0) {
      const n = readPushStagingState()?.items.length ?? 0;
      if (n > 0) batchTotalRef.current = n;
    }
  }, [visible, head]);

  /** RC-04 / TC-E1: после полной загрузки feed убрать id, которых нет в снимке страниц. */
  useEffect(() => {
    if (!visible || !isSignedIn) return;
    if (!feedQuery.isSuccess || !feedQuery.data?.pages) return;
    const st = readPushStagingState();
    if (!st?.items.length) return;
    const feedIds = collectNotificationIdsFromFeedPages(feedQuery.data.pages);
    const filtered = filterStagingItemsAgainstLoadedFeed(st.items, feedIds, Boolean(feedQuery.hasNextPage));
    if (filtered.length === st.items.length) return;
    replaceStagingItems(filtered);
    queueMicrotask(refresh);
  }, [visible, isSignedIn, feedQuery.isSuccess, feedQuery.data?.pages, feedQuery.hasNextPage, refresh]);

  const feedMatch = useMemo(() => {
    if (!head) return undefined;
    return findInPages(feedQuery.data?.pages, head.id);
  }, [feedQuery.data?.pages, head]);

  const queueLen = readPushStagingState()?.items.length ?? 0;
  const batchTotal = batchTotalRef.current || queueLen;
  const progressK = batchTotal > 0 && queueLen > 0 ? batchTotal - queueLen + 1 : 1;

  const modalTitle = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.title) return feedMatch.ui.title;
    if (head.title) return head.title;
    if (feedQuery.isFetching) return copy.loadingTitle;
    return copy.fallbackTitle;
  }, [copy.fallbackTitle, copy.loadingTitle, feedMatch?.ui?.title, feedQuery.isFetching, head]);

  const modalDescription = useMemo(() => {
    if (!head) return '';
    let base = '';
    if (feedMatch?.ui?.message) base = feedMatch.ui.message;
    else if (head.body) base = head.body;
    else if (feedQuery.isFetching) base = copy.loadingDescription;
    else base = copy.fallbackDescription;
    if (batchTotal > 1) {
      return `${base}\n\n${copy.formatQueueProgress(progressK, batchTotal)}`;
    }
    return base;
  }, [
    batchTotal,
    copy.fallbackDescription,
    copy.formatQueueProgress,
    copy.loadingDescription,
    feedMatch?.ui?.message,
    feedQuery.isFetching,
    head,
    progressK,
  ]);

  const primaryLabel = queueLen > 1 ? copy.primaryReadNext : copy.primaryGoToList;

  const closePrompt = useCallback(() => {
    acknowledgeNotificationPrompt();
    setVisible(false);
    setHead(null);
  }, []);

  const finalizeNavigate = useCallback(() => {
    setVisible(false);
    setHead(null);
    navigation.navigate(APP_ROUTER.Notifications as never);
  }, [navigation]);

  const onPrimaryPress = useCallback(() => {
    if (!head || markRead.isPending) return;
    const id = head.id;
    markRead.mutate(id, {
      onSettled: (_data, err) => {
        const is404 = axios.isAxiosError(err) && err.response?.status === 404;
        if (err && !is404) return;

        removeStagingItemById(id);
        const after = readPushStagingState();
        if (!after?.items.length) {
          acknowledgeNotificationPrompt();
          finalizeNavigate();
          return;
        }
        refresh();
      },
    });
  }, [finalizeNavigate, head, markRead, refresh]);

  const onSecondaryPress = useCallback(() => {
    closePrompt();
  }, [closePrompt]);

  return {
    modalVisible: visible && !!head,
    modalTitle,
    modalDescription,
    primaryLabel,
    secondaryLabel: copy.secondaryLabel,
    onPrimaryPress,
    onSecondaryPress,
    primaryLoading: markRead.isPending,
  };
}
