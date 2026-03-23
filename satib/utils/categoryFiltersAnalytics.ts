import type { MapSource } from '@/utils/searchFilters';

export type CategoryFiltersOpenParams = {
  hasPrefill: boolean;
  savedQueriesCount: number;
};

export type CategoryFiltersApplyParams = {
  mapSource: MapSource;
  hasMapPoint: boolean;
};

export function trackCategoryFiltersOpen(_params: CategoryFiltersOpenParams): void {
  // intentionally no-op
}

export function trackCategoryFiltersApply(_params: CategoryFiltersApplyParams): void {
  // intentionally no-op
}

export function trackCategoryFiltersMapSourceSelected(_source: MapSource): void {
  // intentionally no-op
}
