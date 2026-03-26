import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import axios from 'axios';

import type { UpdateUserPayload, UpsertUserRequisitesDto } from './users.types';
import { userMeQueryKey, userRequisitesQueryKey } from './userQueryKeys';
import { usersApi } from './usersApi';

export function useUpdateMeMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateUserPayload) => usersApi.updateMe(payload),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: userMeQueryKey() });
    },
  });
}

export function useUpsertRequisitesMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: UpsertUserRequisitesDto) => usersApi.upsertRequisites(body),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: userMeQueryKey() });
      await qc.invalidateQueries({ queryKey: userRequisitesQueryKey() });
    },
  });
}

export function useDeleteAccountMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => usersApi.deleteUser(userId),
    onSuccess: async () => {
      await qc.removeQueries({ queryKey: ['users'] });
    },
  });
}

export function isForbiddenError(err: unknown): boolean {
  return axios.isAxiosError(err) && err.response?.status === 403;
}

export function isNotFoundError(err: unknown): boolean {
  return axios.isAxiosError(err) && err.response?.status === 404;
}

export function invalidateUserBalanceQueries(qc: QueryClient) {
  return qc.invalidateQueries({ queryKey: ['users', 'me', 'balance'] });
}
