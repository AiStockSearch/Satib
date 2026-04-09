import { useEffect } from 'react';

import type { NotificationFeedResponseDto } from '@/api/notification/notification.types';
import { readPushStagingState, replaceStagingItems } from '@/core/notifications/pushNotificationStaging';
import {
  collectNotificationIdsFromFeedPages,
  filterStagingItemsAgainstLoadedFeed,
} from '@/core/notifications/pushStagingReconcile';

type Params = {
  modalVisible: boolean;
  isSignedIn: boolean;
  feedPages: NotificationFeedResponseDto[] | undefined;
  hasNextPage: boolean;
  rehydrate: () => void;
};

/**
 * RC-04 / TC-E1: убрать id, которых нет в загруженных страницах feed.
 * Side-effect is intentionally isolated for easier testing and to keep the main hook readable.
 */
export function usePushPromptReconcile({
  modalVisible,
  isSignedIn,
  feedPages,
  hasNextPage,
  rehydrate,
}: Params): void {
  useEffect(() => {
    if (!modalVisible || !isSignedIn) return;
    if (!feedPages) return;

    const st = readPushStagingState();
    if (!st?.items.length) return;

    const feedIds = collectNotificationIdsFromFeedPages(feedPages);
    const filtered = filterStagingItemsAgainstLoadedFeed(st.items, feedIds, Boolean(hasNextPage));
    if (filtered.length === st.items.length) return;

    replaceStagingItems(filtered);
    queueMicrotask(rehydrate);
  }, [feedPages, hasNextPage, isSignedIn, modalVisible, rehydrate]);
}

