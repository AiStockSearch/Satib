import type { MarkerLike } from './mergeMarkersByListingId';

export const REALTY_SUBCATEGORY_FILTERS = [
  'all',
  'buy-home',
  'travel',
  'long-rent',
  'commercial',
  'other',
] as const;

export type RealtySubcategoryFilter = (typeof REALTY_SUBCATEGORY_FILTERS)[number];

export function filterRealtyMarkers<T extends MarkerLike>(
  markers: readonly T[],
  subcategory: RealtySubcategoryFilter,
): T[] {
  const hasExplicitCategory = markers.some((marker) => marker.categorySlug != null && marker.categorySlug.length > 0);
  const realtyOnly = hasExplicitCategory
    ? markers.filter((marker) => marker.categorySlug === 'realty')
    : [...markers];
  if (subcategory === 'all') {
    return [...realtyOnly];
  }

  return realtyOnly.filter((marker) => marker.subcategorySlug === subcategory);
}
