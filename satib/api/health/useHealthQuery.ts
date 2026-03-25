import { useQuery } from '@tanstack/react-query';
import { healthApi } from './healthApi';

export function useHealthQuery() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => healthApi.getHealth(),
    retry: 0,
  });
}

