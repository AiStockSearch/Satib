import { useQuery } from '@tanstack/react-query';

import { userRequisitesQueryKey } from './userQueryKeys';
import { usersApi } from './usersApi';

export { userRequisitesQueryKey } from './userQueryKeys';

export function useUserRequisitesQuery(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: userRequisitesQueryKey(),
    queryFn: () => usersApi.getRequisites(),
    enabled: options?.enabled ?? true,
    retry: 1,
  });
}
