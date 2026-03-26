import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

import { userRequisitesQueryKey } from './userQueryKeys';
import { usersApi } from './usersApi';

export { userRequisitesQueryKey } from './userQueryKeys';

export function useUserRequisitesQuery(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: userRequisitesQueryKey(),
    queryFn: () => usersApi.getRequisites(),
    enabled: options?.enabled ?? true,
    retry: (failureCount, err) => {
      if (axios.isAxiosError(err) && err.response?.status === 404) return false;
      return failureCount < 1;
    },
  });
}
