import type { FamousSearchQuery } from '@/core/datastore/types';

export function getSavedSearchQueryKey(query: FamousSearchQuery): string {
  return typeof query === 'string' ? query.trim() : JSON.stringify(query);
}
