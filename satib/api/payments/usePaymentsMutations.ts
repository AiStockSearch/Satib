import { useMutation } from '@tanstack/react-query';

import type { TopUpDto } from './payments.types';
import { paymentsApi } from './paymentsApi';
import { paymentsTopUpMutationKey } from './paymentsQueryKeys';

export function usePaymentsTopUpMutation() {
  return useMutation({
    mutationKey: paymentsTopUpMutationKey(null),
    mutationFn: (payload: TopUpDto) => paymentsApi.topUp(payload),
    retry: 0,
  });
}

