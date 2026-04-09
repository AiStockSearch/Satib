import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer } from 'react';

import { useMarkNotificationReadMutation, useNotificationFeedQuery } from '@/api/notification';
import type { NotificationDto, NotificationFeedResponseDto } from '@/api/notification/notification.types';
import {
  acknowledgeNotificationPrompt,
  readPushStagingState,
  removeStagingItemById,
  type PushStagingItem,
} from '@/core/notifications/pushNotificationStaging';
import { useEventBusListener } from '@/core/react/AppCoreProvider';
import { useAuth } from '@/navigation/auth/AuthContext';
import {
  activeDotSlot,
  slotFullyPreviewSeen,
} from '@/screens/Home/components/PushNotificationPromptModal/pushQueuePagerDots';
import type { HomeNotificationPushPromptCopy } from './HomeHooks.types';
import { initialPushPromptState, pushPromptReducer } from './pushPromptState';
import { usePushPromptReconcile } from './usePushPromptReconcile';

export type UseHomeNotificationPushPromptParams = {
  copy: HomeNotificationPushPromptCopy;
  onNavigateToNotifications: () => void;
};

function findInPages(pages: NotificationFeedResponseDto[] | undefined, id: string): NotificationDto | undefined {
  if (!pages) return undefined;
  for (const page of pages) {
    const hit = page.items?.find((x) => x.id === id);
    if (hit) return hit;
  }
  return undefined;
}

export function useHomeNotificationPushPrompt({
  copy,
  onNavigateToNotifications,
}: UseHomeNotificationPushPromptParams) {
  const { isSignedIn } = useAuth();
  const [ui, dispatch] = useReducer(pushPromptReducer, initialPushPromptState);

  const staging = useMemo(() => readPushStagingState(), [ui.stagingEpoch]);
  const items = staging?.items ?? [];
  const promptPending = staging?.promptPending === true;
  const lastIndex = Math.max(0, items.length - 1);
  const index = items.length === 0 ? 0 : Math.min(ui.activeIndex, lastIndex);
  const head: PushStagingItem | null = items.length > 0 ? items[index]! : null;

  const modalVisible = Boolean(isSignedIn && promptPending && head);

  const feedQuery = useNotificationFeedQuery(
    { limit: 20, onlyUnread: false },
    { enabled: isSignedIn && modalVisible }
  );

  const markRead = useMarkNotificationReadMutation({ limit: 20, onlyUnread: false });

  useEffect(() => {
    dispatch({ type: 'clampIndex', itemCount: items.length });
  }, [items.length]);

  const itemIdsKey = useMemo(() => items.map((x) => x.id).join('\0'), [items]);

  useEffect(() => {
    dispatch({ type: 'prunePreviewSeen', ids: items.map((x) => x.id) });
  }, [itemIdsKey]);

  useLayoutEffect(() => {
    if (!head?.id) return;
    dispatch({ type: 'markPreviewSeen', id: head.id });
  }, [head?.id]);

  const rehydrate = useCallback(() => {
    dispatch({ type: 'rehydrate' });
  }, []);

  useFocusEffect(
    useCallback(() => {
      rehydrate();
    }, [rehydrate])
  );

  useEventBusListener('notifications:invalidate', () => {
    if (isSignedIn) queueMicrotask(rehydrate);
  });

  usePushPromptReconcile({
    modalVisible,
    isSignedIn,
    feedPages: feedQuery.data?.pages,
    hasNextPage: feedQuery.hasNextPage,
    rehydrate,
  });

  const feedMatch = useMemo(() => {
    if (!head) return undefined;
    return findInPages(feedQuery.data?.pages, head.id);
  }, [feedQuery.data?.pages, head]);

  const queueCurrent = index + 1;
  const queueTotal = items.length;

  const itemIds = useMemo(() => items.map((x) => x.id), [items]);

  const pagerDots = useMemo(() => {
    if (queueTotal <= 1) return null;
    const activeSlot = activeDotSlot(index, queueTotal);
    const slotFullySeen: [boolean, boolean, boolean] = [
      slotFullyPreviewSeen(0, queueTotal, itemIds, ui.previewSeenIds),
      slotFullyPreviewSeen(1, queueTotal, itemIds, ui.previewSeenIds),
      slotFullyPreviewSeen(2, queueTotal, itemIds, ui.previewSeenIds),
    ];
    return { activeSlot, slotFullySeen };
  }, [queueTotal, index, itemIds, ui.previewSeenIds]);

  const bodyPreviewSeen = Boolean(head && ui.previewSeenIds[head.id]);

  const modalTitle = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.title) return feedMatch.ui.title;
    if (head.title) return head.title;
    if (feedQuery.isFetching) return copy.loadingTitle;
    return copy.fallbackTitle;
  }, [copy.fallbackTitle, copy.loadingTitle, feedMatch?.ui?.title, feedQuery.isFetching, head]);

  const modalBody = useMemo(() => {
    if (!head) return '';
    if (feedMatch?.ui?.message) return feedMatch.ui.message;
    if (head.body) return head.body;
    if (feedQuery.isFetching) return copy.loadingDescription;
    return copy.fallbackDescription;
  }, [copy.fallbackDescription, copy.loadingDescription, feedMatch?.ui?.message, feedQuery.isFetching, head]);

  const onQueuePrev = useCallback(() => {
    dispatch({ type: 'pagerPrev' });
  }, []);

  const onQueueNext = useCallback(() => {
    const len = readPushStagingState()?.items?.length ?? 0;
    dispatch({ type: 'pagerNext', itemCount: len });
  }, []);

  const closePrompt = useCallback(() => {
    acknowledgeNotificationPrompt();
    rehydrate();
  }, [rehydrate]);

  const finalizeNavigate = useCallback(() => {
    rehydrate();
    onNavigateToNotifications();
  }, [onNavigateToNotifications, rehydrate]);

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
        rehydrate();
      },
    });
  }, [finalizeNavigate, head, markRead, rehydrate]);

  const onSecondaryPress = useCallback(() => {
    closePrompt();
  }, [closePrompt]);

  return {
    modalVisible,
    modalTitle,
    modalBody,
    queueCurrent,
    queueTotal,
    pagerDots,
    bodyPreviewSeen,
    onQueuePrev,
    onQueueNext,
    primaryLabel: copy.primaryGoToFeed,
    secondaryLabel: copy.secondaryLabel,
    onPrimaryPress,
    onSecondaryPress,
    primaryLoading: markRead.isPending,
  };
}
