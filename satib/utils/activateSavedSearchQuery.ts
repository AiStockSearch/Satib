import type { FamousSearchQuery } from '@/core/datastore/types';
import type { NormalizedSearchQuery } from '@/utils/searchFilters';
import { categoryFiltersApi } from '@/utils/categoryFiltersApi';

type SearchMutations = {
  removeSearchQuery: (query: FamousSearchQuery) => void;
  addSearchQuery: (query: FamousSearchQuery) => void;
};

function isNormalizedSearchQuery(value: FamousSearchQuery): value is NormalizedSearchQuery {
  if (typeof value !== 'object' || value === null) return false;
  const filters = (value as { filters?: unknown }).filters;
  return typeof filters === 'object' && filters !== null;
}

/**
 * Делает сохранённый поиск «активным» (последним в списке) и синхронизирует latest для API, если есть полный объект фильтров.
 */
export function activateSavedSearchQuery(query: FamousSearchQuery, actions: SearchMutations): void {
  actions.removeSearchQuery(query);
  actions.addSearchQuery(query);
  if (isNormalizedSearchQuery(query)) {
    void categoryFiltersApi.saveLatest(query);
  }
}
