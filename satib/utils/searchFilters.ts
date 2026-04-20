import type { FamousSearchQuery } from '@/core/datastore/types';
import type { ListingWizardCategorySegment } from '@/features/listing-wizard';
import { inferLocationIdsFromLabel } from '@/screens/CategoryFilters/utils/categoryFiltersLocationRegions';

export type MapSource = 'list' | 'geolocation' | 'webview';

export type SearchFilterPayload = {
  category: string;
  location: string;
  /** Slug для query `region` в GET `/ads` и `/search/ads` (из дерева регионов или статики). */
  regionSlug?: string;
  price: {
    min: number | null;
    max: number | null;
  };
  condition: 'any' | 'new' | 'used';
  /** Диагонали экрана (мультивыбор). */
  diagonal: string[];
  processorManufacturers: string[];
  processorModels: string[];
  rating: {
    from: number;
    to: number;
  };
  exchangeEnabled: boolean;
  mapSource: MapSource;
  mapPoint: {
    lat: number;
    lng: number;
    address: string;
  } | null;
  dynamicAttributes?: Record<string, unknown>;
};

export type NormalizedSearchQuery = {
  query: string;
  categoryPath: string;
  location: string;
  sortLabel: string;
  emailEnabled: boolean;
  filters: SearchFilterPayload;
};

export type CategoryFiltersInitialValues = {
  category: string;
  /** Если задан (например из сохранённого состояния), имеет приоритет над строкой `category`. */
  categoryPath?: ListingWizardCategorySegment[];
  location: string;
  /** Slug региона из последнего применённого поиска (`filters.regionSlug`). */
  locationSearchRegionSlug?: string;
  /** Выбор страны в экране фильтров (id из LOCATION_COUNTRY_OPTIONS). */
  locationCountryId: string;
  /** Выбор района в экране фильтров (id из списка по стране). */
  locationDistrictId: string;
  minPrice: string;
  maxPrice: string;
  condition: 'any' | 'new' | 'used';
  diagonal: string[];
  processorManufacturers: string[];
  processorModels: string[];
  ratingFrom: string;
  ratingTo: string;
  exchangeEnabled: boolean;
  mapSource: MapSource;
  mapLat: string;
  mapLng: string;
  mapAddress: string;
  dynamicAttributes?: Record<string, unknown>;
};

function arraysEqualSorted(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.every((v, i) => v === sb[i]);
}

function mapPointEqual(
  a: SearchFilterPayload['mapPoint'],
  b: SearchFilterPayload['mapPoint']
): boolean {
  if (a == null && b == null) return true;
  if (a == null || b == null) return false;
  return a.lat === b.lat && a.lng === b.lng && a.address === b.address;
}

/**
 * Сколько «измерений» фильтра отличаются от baseline (как в CategoryFilters до применения).
 * Используется для бейджа на кнопке «Фильтры».
 */
export function countActiveFilterDimensions(
  applied: SearchFilterPayload,
  baseline: SearchFilterPayload
): number {
  let n = 0;
  if (applied.category !== baseline.category) n += 1;
  if (
    applied.location !== baseline.location ||
    (applied.regionSlug?.trim() ?? '') !== (baseline.regionSlug?.trim() ?? '')
  ) {
    n += 1;
  }
  if (applied.price.min !== baseline.price.min || applied.price.max !== baseline.price.max) {
    n += 1;
  }
  if (applied.condition !== baseline.condition) n += 1;
  if (!arraysEqualSorted(applied.diagonal, baseline.diagonal)) n += 1;
  if (!arraysEqualSorted(applied.processorManufacturers, baseline.processorManufacturers)) n += 1;
  if (!arraysEqualSorted(applied.processorModels, baseline.processorModels)) n += 1;
  if (applied.rating.from !== baseline.rating.from || applied.rating.to !== baseline.rating.to) {
    n += 1;
  }
  if (applied.exchangeEnabled !== baseline.exchangeEnabled) n += 1;
  if (applied.mapSource !== baseline.mapSource || !mapPointEqual(applied.mapPoint, baseline.mapPoint)) {
    n += 1;
  }
  return n;
}

/** Последний сохранённый объект запроса с полем `filters` (как после CategoryFilters → apply). */
export function getLastSearchFilterPayload(queries: FamousSearchQuery[]): SearchFilterPayload | null {
  for (let i = queries.length - 1; i >= 0; i -= 1) {
    const q = queries[i];
    if (typeof q !== 'object' || q === null) continue;
    const raw = (q as { filters?: unknown }).filters;
    if (raw && typeof raw === 'object') {
      return raw as SearchFilterPayload;
    }
  }
  return null;
}

function toNumber(value: unknown, fallback: number): number {
  const next = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(next) ? next : fallback;
}

function clampRating(value: number): number {
  return Math.max(0, Math.min(10, value));
}

function normalizeArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : [];
}

/** Нормализует diagonal из payload: массив строк или legacy одна строка. */
export function normalizeDiagonals(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((x): x is string => typeof x === 'string');
  if (typeof value === 'string' && value.trim() !== '') return [value];
  return [];
}

export function normalizeFilterPayload(
  payload: Record<string, unknown>,
  sortLabel: string
): NormalizedSearchQuery {
  const rawPrice = (payload.price as { min?: unknown; max?: unknown } | undefined) ?? {};
  const rawRating = (payload.rating as { from?: unknown; to?: unknown } | undefined) ?? {};
  const mapSource = payload.mapSource;

  return {
    query: (payload.category as string | undefined) ?? '',
    categoryPath: (payload.category as string | undefined) ?? '',
    location: (payload.location as string | undefined) ?? '',
    sortLabel,
    emailEnabled: false,
    filters: {
      category: (payload.category as string | undefined) ?? '',
      location: (payload.location as string | undefined) ?? '',
      ...(() => {
        const rs = (payload.regionSlug as string | undefined)?.trim();
        return rs ? { regionSlug: rs } : {};
      })(),
      price: {
        min: rawPrice.min === null || rawPrice.min === '' ? null : toNumber(rawPrice.min, 0),
        max: rawPrice.max === null || rawPrice.max === '' ? null : toNumber(rawPrice.max, 0),
      },
      condition: (payload.condition as SearchFilterPayload['condition'] | undefined) ?? 'any',
      diagonal: normalizeDiagonals(payload.diagonal),
      processorManufacturers: normalizeArray(payload.processorManufacturers),
      processorModels: normalizeArray(payload.processorModels),
      rating: {
        from: clampRating(toNumber(rawRating.from, 0)),
        to: clampRating(toNumber(rawRating.to, 10)),
      },
      exchangeEnabled: Boolean(payload.exchangeEnabled),
      mapSource:
        mapSource === 'geolocation' || mapSource === 'webview'
          ? mapSource
          : 'list',
      mapPoint:
        payload.mapPoint && typeof payload.mapPoint === 'object'
          ? {
              lat: toNumber((payload.mapPoint as { lat?: unknown }).lat, 0),
              lng: toNumber((payload.mapPoint as { lng?: unknown }).lng, 0),
              address: String((payload.mapPoint as { address?: unknown }).address ?? ''),
            }
          : null,
      dynamicAttributes:
        payload.dynamicAttributes && typeof payload.dynamicAttributes === 'object'
          ? (payload.dynamicAttributes as Record<string, unknown>)
          : {},
    },
  };
}

export function getInitialValuesFromSearchQueries(
  queries: FamousSearchQuery[],
  defaults: CategoryFiltersInitialValues
): CategoryFiltersInitialValues {
  const last = queries[queries.length - 1];
  if (!last || typeof last === 'string') return defaults;
  const filters = (last as { filters?: Partial<SearchFilterPayload> }).filters;
  if (!filters) return defaults;

  const location = filters.location ?? defaults.location;
  const inferred = inferLocationIdsFromLabel(location);

  const savedRegionSlug =
    typeof filters.regionSlug === 'string' && filters.regionSlug.trim() !== ''
      ? filters.regionSlug.trim()
      : '';

  const next: CategoryFiltersInitialValues = {
    category: filters.category ?? defaults.category,
    categoryPath: defaults.categoryPath,
    location,
    locationSearchRegionSlug: savedRegionSlug || (defaults.locationSearchRegionSlug ?? ''),
    locationCountryId: inferred.countryId || defaults.locationCountryId,
    locationDistrictId: inferred.districtId || defaults.locationDistrictId,
    minPrice: filters.price?.min == null ? '' : String(filters.price.min),
    maxPrice: filters.price?.max == null ? '' : String(filters.price.max),
    condition: filters.condition ?? defaults.condition,
    diagonal:
      filters.diagonal === undefined || filters.diagonal === null
        ? defaults.diagonal
        : normalizeDiagonals(filters.diagonal),
    processorManufacturers: filters.processorManufacturers?.length
      ? filters.processorManufacturers
      : defaults.processorManufacturers,
    processorModels: filters.processorModels?.length
      ? filters.processorModels
      : defaults.processorModels,
    ratingFrom: String(filters.rating?.from ?? defaults.ratingFrom),
    ratingTo: String(filters.rating?.to ?? defaults.ratingTo),
    exchangeEnabled: filters.exchangeEnabled ?? defaults.exchangeEnabled,
    mapSource: filters.mapSource ?? defaults.mapSource,
    mapLat: filters.mapPoint == null ? defaults.mapLat : String(filters.mapPoint.lat),
    mapLng: filters.mapPoint == null ? defaults.mapLng : String(filters.mapPoint.lng),
    mapAddress: filters.mapPoint?.address ?? defaults.mapAddress,
    dynamicAttributes:
      filters.dynamicAttributes && typeof filters.dynamicAttributes === 'object'
        ? (filters.dynamicAttributes as Record<string, unknown>)
        : (defaults.dynamicAttributes ?? {}),
  };

  return next;
}
