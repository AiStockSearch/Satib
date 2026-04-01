import type { UserMeBalanceQueryParams } from './users.types';

export const userMeQueryKey = () => ['users', 'me'] as const;

export const userByIdQueryKey = (id: string) => ['users', 'byId', id] as const;

export const userMeBalanceQueryKey = (params: UserMeBalanceQueryParams = {}) =>
  ['users', 'me', 'balance', params] as const;

export const userRequisitesQueryKey = () => ['users', 'requisites'] as const;
