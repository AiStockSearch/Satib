import { useMemo } from 'react';
import { useQueries } from '@tanstack/react-query';

import { usersApi } from '@/api/users';
import { userByIdQueryKey } from '@/api/users/userQueryKeys';

import type { ChatListTitleLabels } from '../chatListTitleResolve';
import { resolveChatListRowTitle } from '../chatListTitleResolve';

const COMPANION_PROFILE_STALE_MS = 5 * 60 * 1000;

/**
 * Параллельная подгрузка имён собеседников для списка чатов.
 * Ключи RQ совпадают с остальным приложением (`userByIdQueryKey`) — кэш переиспользуется.
 */
export function useChatCompanionTitles(companionIds: readonly string[], labels: ChatListTitleLabels) {
  const sortedUniqueIds = useMemo(() => {
    const set = new Set<string>();
    for (const raw of companionIds) {
      const id = raw?.trim();
      if (id) set.add(id);
    }
    return [...set].sort();
  }, [companionIds]);

  const queries = useQueries({
    queries: sortedUniqueIds.map((id) => ({
      queryKey: userByIdQueryKey(id),
      queryFn: () => usersApi.getUserById(id),
      enabled: id.length > 0,
      staleTime: COMPANION_PROFILE_STALE_MS,
      retry: 1,
    })),
  });

  const queryProjection = useMemo(
    () => queries.map((q) => ({ data: q.data, isError: q.isError })),
    [queries]
  );

  const titleByCompanionId = useMemo(() => {
    const out: Record<string, string> = {};
    sortedUniqueIds.forEach((id, index) => {
      const q = queryProjection[index];
      if (!q) return;
      out[id] = resolveChatListRowTitle(id, q, labels);
    });
    return out;
  }, [sortedUniqueIds, queryProjection, labels]);

  return titleByCompanionId;
}
