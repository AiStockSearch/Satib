import type { TopUpDto } from './payments.types';

export const paymentsServicesQueryKey = (params?: { lang?: 'ru' | 'uz' | 'tj'; xLocale?: string }) =>
  ['payments', 'services', params ?? null] as const;

export const paymentsStatusQueryKey = (id: string) => ['payments', 'status', id] as const;

export const paymentsTopUpMutationKey = (payload?: Pick<TopUpDto, 'method'> | null) =>
  ['payments', 'top-up', payload?.method ?? null] as const;

