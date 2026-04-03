import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import axios from 'axios';
import { useCallback, useEffect, useMemo, useState } from 'react';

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
  /** Primary CTA: перейти к сообщению / в ленту после очереди (не «Далее»). */
  primaryGoToMessage: string;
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [tick, setTick] = useState(0);

  const staging = useMemo(() => readPushStagingState(), [tick]);
  const items = staging?.items ?? [];
  const promptPending = staging?.promptPending === true;
  const maxIdx = Math.max(0, items.length - 1);
  const idx = items.length === 0 ? 0 : Math.min(activeIndex, maxIdx);
  const head: PushStagingItem | null = items.length > 0 ? items[idx]! : null;

  const modalVisible = Boolean(isSignedIn && promptPending && head);

  const feedQuery = useNotificationFeedQuery(
    { limit: 20, onlyUnread: false },
    { enabled: isSignedIn && modalVisible }
  );

  const markRead = useMarkNotificationReadMutation({ limit: 20, onlyUnread: false });

  useEffect(() => {
    if (activeIndex > maxIdx && maxIdx >= 0) {
      setActiveIndex(maxIdx);
    }
  }, [activeIndex, maxIdx]);

  const refresh = useCallback(() => {
    if (!isSignedIn) {
      setActiveIndex(0);
      setTick((t) => t + 1);
      return;
    }
    const st = readPushStagingState();
    if (st?.promptPending && st.items[0]) {
      setActiveIndex(0);
      setTick((t) => t + 1);
      return;
    }
    setActiveIndex(0);
    setTick((t) => t + 1);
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

  /** RC-04 / TC-E1: после полной загрузки feed убрать id, которых нет в снимке страниц. */
  useEffect(() => {
    if (!modalVisible || !isSignedIn) return;
    if (!feedQuery.isSuccess || !feedQuery.data?.pages) return;
    const st = readPushStagingState();
    if (!st?.items.length) return;
    const feedIds = collectNotificationIdsFromFeedPages(feedQuery.data.pages);
    const filtered = filterStagingItemsAgainstLoadedFeed(st.items, feedIds, Boolean(feedQuery.hasNextPage));
    if (filtered.length === st.items.length) return;
    replaceStagingItems(filtered);
    queueMicrotask(refresh);
  }, [modalVisible, isSignedIn, feedQuery.isSuccess, feedQuery.data?.pages, feedQuery.hasNextPage, refresh]);

  const feedMatch = useMemo(() => {
    if (!head) return undefined;
    return findInPages(feedQuery.data?.pages, head.id);
  }, [feedQuery.data?.pages, head]);

  const queueLen = items.length;
  const queueCurrent = idx + 1;
  const queueTotal = queueLen;

  const modalTitle = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.title) return feedMatch.ui.title;
    if (head.title) return head.title;
    if (feedQuery.isFetching) return copy.loadingTitle;
    return copy.fallbackTitle;
  }, [copy.fallbackTitle, copy.loadingTitle, feedMatch?.ui?.title, feedQuery.isFetching, head]);

  /** Без строки «N из M» — прогресс в пейджере модалки. */
  const modalBody = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.message) return feedMatch.ui.message;
    if (head.body) return head.body;
    if (feedQuery.isFetching) return copy.loadingDescription;
    return copy.fallbackDescription;
  }, [copy.fallbackDescription, copy.loadingDescription, feedMatch?.ui?.message, feedQuery.isFetching, head]);

  const onQueuePrev = useCallback(() => {
    setActiveIndex((i) => Math.max(0, i - 1));
  }, []);

  const onQueueNext = useCallback(() => {
    setActiveIndex((i) => {
      const st = readPushStagingState();
      const len = st?.items?.length ?? 0;
      const m = Math.max(0, len - 1);
      return Math.min(m, i + 1);
    });
  }, []);

  const closePrompt = useCallback(() => {
    acknowledgeNotificationPrompt();
    setActiveIndex(0);
    setTick((t) => t + 1);
  }, []);

  const finalizeNavigate = useCallback(() => {
    setActiveIndex(0);
    setTick((t) => t + 1);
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
    modalVisible,
    modalTitle,
    modalBody,
    queueCurrent,
    queueTotal,
    onQueuePrev,
    onQueueNext,
    primaryLabel: copy.primaryGoToMessage,
    secondaryLabel: copy.secondaryLabel,
    onPrimaryPress,
    onSecondaryPress,
    primaryLoading: markRead.isPending,
  };
}
