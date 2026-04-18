import type { AdsRegionsTreeItemDto } from '@/api/ads/ads.types';
import {
  getLocationDistrictOptions,
  type LocationDistrictOption,
} from '@/screens/CategoryFilters/utils/categoryFiltersLocationRegions';

const APP_COUNTRY_TO_API_CODE: Record<string, string> = {
  uz: 'UZ',
  tj: 'TJ',
};

function pickNameRu(x: { name_ru?: string; name_uz?: string; name_tj?: string }): string {
  if (typeof x.name_ru === 'string' && x.name_ru.trim()) return x.name_ru.trim();
  if (typeof x.name_uz === 'string' && x.name_uz.trim()) return x.name_uz.trim();
  if (typeof x.name_tj === 'string' && x.name_tj.trim()) return x.name_tj.trim();
  return '';
}

/**
 * Строит плоский список «районов» для модалки из `GET /ads/regions/tree`.
 * `regionSlug` для `/search/ads` — код **родительского** региона (вилоят), как в домене объявлений.
 */
export function buildLocationDistrictOptionsFromAdsRegionsTree(
  countryId: string,
  tree: AdsRegionsTreeItemDto[] | undefined | null
): LocationDistrictOption[] {
  const apiCountry = APP_COUNTRY_TO_API_CODE[countryId];
  if (!apiCountry || !Array.isArray(tree) || tree.length === 0) return [];

  const rows: LocationDistrictOption[] = [];
  for (const region of tree) {
    if (String(region.country_code).toUpperCase() !== apiCountry) continue;
    const parentSlug = String(region.code ?? '').trim();
    if (!parentSlug) continue;

    const children = Array.isArray(region.children) ? region.children : [];
    if (children.length > 0) {
      for (const ch of children) {
        const childCode = String(ch.code ?? '').trim();
        if (!childCode) continue;
        const id = `${countryId}-${parentSlug}-${childCode}`;
        const label = pickNameRu(ch) || childCode;
        rows.push({ id, label, regionSlug: parentSlug });
      }
    } else {
      const label = pickNameRu(region) || parentSlug;
      rows.push({ id: `${countryId}-${parentSlug}`, label, regionSlug: parentSlug });
    }
  }

  rows.sort((a, b) => a.label.localeCompare(b.label, 'ru', { sensitivity: 'base' }));
  return rows;
}

export function getMergedLocationDistrictOptions(
  countryId: string,
  tree: AdsRegionsTreeItemDto[] | undefined | null
): LocationDistrictOption[] {
  if (!countryId) return [];
  if (countryId === 'uz' || countryId === 'tj') {
    const fromApi = buildLocationDistrictOptionsFromAdsRegionsTree(countryId, tree);
    if (fromApi.length > 0) return fromApi;
  }
  return getLocationDistrictOptions(countryId);
}
