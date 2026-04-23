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
  const realtyOnly = markers.filter((marker) => marker.categorySlug === 'realty');
  if (subcategory === 'all') {
    return [...realtyOnly];
  }

  return realtyOnly.filter((marker) => marker.subcategorySlug === subcategory);
}
