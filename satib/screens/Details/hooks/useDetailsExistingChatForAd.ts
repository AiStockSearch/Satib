import { useCallback, useMemo } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { chatsApi, DETAILS_CHATS_LIST_QUERY_KEY, invalidateDetailsAskSellerCaches } from '@/api/chats';
import { useAuth } from '@/navigation/auth/AuthContext';

import { buildDetailsChatPreviewLines, type DetailsChatPreviewLine } from './detailsChatPreviewModel';

/** Запрашиваем с запасом на случай кривого порядка/дубликатов на бэкенде. */
const PREVIEW_FETCH_LIMIT = 8;

export type { DetailsChatPreviewLine };

export function useDetailsExistingChatForAd(itemId: string) {
  const { isSignedIn } = useAuth();
  const queryClient = useQueryClient();
  const trimmedItemId = itemId.trim();

  useFocusEffect(
    useCallback(() => {
      if (!isSignedIn || trimmedItemId.length === 0) return;
      invalidateDetailsAskSellerCaches(queryClient);
    }, [isSignedIn, queryClient, trimmedItemId])
  );

  const listQuery = useQuery({
    queryKey: DETAILS_CHATS_LIST_QUERY_KEY,
    queryFn: () => chatsApi.getChats({ filter: 'all' }),
    enabled: isSignedIn && trimmedItemId.length > 0,
    staleTime: 10_000,
    retry: 1,
  });

  const listRow = useMemo(() => {
    const rows = listQuery.data;
    if (!rows || !trimmedItemId) return null;
    return rows.find((r) => (r.ad?.id ?? '').trim() === trimmedItemId) ?? null;
  }, [listQuery.data, trimmedItemId]);

  const chatId = (listRow?.chatId ?? listRow?.id ?? '').trim();
  const viewerIsSeller = Boolean(listRow?.isSeller);

  const messagesPreviewQuery = useQuery({
    queryKey: ['chats', 'messages', chatId, 'details-preview'],
    queryFn: () => chatsApi.getMessages(chatId, { limit: PREVIEW_FETCH_LIMIT, order: 'desc' }),
    enabled: isSignedIn && chatId.length > 0,
    staleTime: 10_000,
    retry: 1,
  });

  const previewLines = useMemo(
    () => buildDetailsChatPreviewLines(messagesPreviewQuery.data, listRow),
    [listRow, messagesPreviewQuery.data]
  );

  const hasFallbackPreview = Boolean((listRow?.lastMessagePreview ?? '').trim());
  const isPreviewBodyLoading =
    chatId.length > 0 && messagesPreviewQuery.isPending && previewLines.length === 0 && !hasFallbackPreview;

  return {
    existingChatId: chatId.length > 0 ? chatId : null,
    previewLines,
    isPreviewBodyLoading,
    viewerIsSeller,
  };
}
