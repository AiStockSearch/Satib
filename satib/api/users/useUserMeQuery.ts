import { useQuery } from '@tanstack/react-query';

import { userMeQueryKey } from './userQueryKeys';
import { usersApi } from './usersApi';

export { userMeQueryKey } from './userQueryKeys';

export function useUserMeQuery(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: userMeQueryKey(),
    queryFn: () => usersApi.getMe(),
    enabled: options?.enabled ?? true,
    retry: 1,
  });
}
