import type { RealtySubcategoryFilter } from './realtyCategoryFilter';

const REALTY_MARKER_COLOR_FALLBACK = '#455A64';

const REALTY_MARKER_COLOR_BY_SUBCATEGORY: Record<Exclude<RealtySubcategoryFilter, 'all'>, string> = {
  'buy-home': '#2E7D32',
  travel: '#EF6C00',
  'long-rent': '#1565C0',
  commercial: '#6A1B9A',
  other: '#00838F',
};

export function resolveMarkerColorByRealtySubcategory(subcategory?: string | null): string {
  if (!subcategory) {
    return REALTY_MARKER_COLOR_FALLBACK;
  }

  return REALTY_MARKER_COLOR_BY_SUBCATEGORY[
    subcategory as Exclude<RealtySubcategoryFilter, 'all'>
  ] ?? REALTY_MARKER_COLOR_FALLBACK;
}
