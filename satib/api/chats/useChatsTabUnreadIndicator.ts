import { useQuery } from '@tanstack/react-query';

import { chatsApi } from './chatsApi';
import { DETAILS_CHATS_LIST_QUERY_KEY } from './chatsQueryKeys';

/**
 * Dot on bottom tab "Chats": same RQ cache as Profile / Details preview (`DETAILS_CHATS_LIST_QUERY_KEY`).
 * While list is not yet loaded, returns false (no misleading badge).
 */
export function useChatsTabUnreadIndicator(enabled: boolean): boolean {
  const { data } = useQuery({
    queryKey: DETAILS_CHATS_LIST_QUERY_KEY,
    queryFn: () => chatsApi.getChats({ filter: 'all', search: '' }),
    enabled,
    staleTime: 10_000,
    retry: 1,
  });

  if (!data?.length) return false;
  return data.some((item) => item.isUnread);
}
