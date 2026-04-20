import {
  resolveCategoryFiltersSearchRegionSlugForApi,
  type ApplyPayloadInput,
} from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';
import { mapDynamicAttributesToSearchParams } from '@/screens/CategoryFilters/domain/mapDynamicAttributesToSearchParams';
import { mapDynamicAttributesToSummary } from '@/screens/CategoryFilters/domain/mapDynamicAttributesToSummary';

function parsePriceField(value: string): number | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : undefined;
}

/**
 * Параметры навигации на `HomeSearch` после «Показать» на экране фильтров категории.
 */
export function buildHomeSearchParamsFromCategoryFiltersApply(draft: ApplyPayloadInput): {
  searchCategoryId?: string;
  searchRegion?: string;
  searchMinPrice?: number;
  searchMaxPrice?: number;
  searchDynamicAttributes?: Record<string, string | number | boolean>;
  searchFiltersSummary?: string;
} {
  const categoryId = draft.selectedCategoryId?.trim() ?? '';
  const region = resolveCategoryFiltersSearchRegionSlugForApi(draft);
  const minPrice = parsePriceField(draft.minPrice);
  const maxPrice = parsePriceField(draft.maxPrice);
  const dynamicAttributes = mapDynamicAttributesToSearchParams(draft.dynamicAttributes ?? {});

  const parts: string[] = [];
  const cat = draft.selectedCategory.trim();
  if (cat) parts.push(cat);
  const loc = draft.selectedLocation.trim();
  if (loc) parts.push(loc);
  const minL = draft.minPrice.trim();
  const maxL = draft.maxPrice.trim();
  if (minL || maxL) {
    parts.push(`${minL || '…'} — ${maxL || '…'}`);
  }
  parts.push(...mapDynamicAttributesToSummary(draft.dynamicAttributes));

  return {
    ...(categoryId ? { searchCategoryId: categoryId } : {}),
    ...(region ? { searchRegion: region } : {}),
    ...(minPrice != null ? { searchMinPrice: minPrice } : {}),
    ...(maxPrice != null ? { searchMaxPrice: maxPrice } : {}),
    ...(Object.keys(dynamicAttributes).length > 0 ? { searchDynamicAttributes: dynamicAttributes } : {}),
    ...(parts.length > 0 ? { searchFiltersSummary: parts.join(' · ') } : {}),
  };
}
