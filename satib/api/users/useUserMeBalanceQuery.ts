import { useQuery } from '@tanstack/react-query';

import type { UserMeBalanceQueryParams } from './users.types';
import { userMeBalanceQueryKey } from './userQueryKeys';
import { usersApi } from './usersApi';

export { userMeBalanceQueryKey } from './userQueryKeys';

export function useUserMeBalanceQuery(
  params: UserMeBalanceQueryParams = {},
  options?: { enabled?: boolean }
) {
  const merged: UserMeBalanceQueryParams = { select: params.select ?? 'all', ...params };

  return useQuery({
    queryKey: userMeBalanceQueryKey(merged),
    queryFn: () => usersApi.getMyBalance(merged),
    enabled: options?.enabled ?? true,
    retry: 1,
  });
}
