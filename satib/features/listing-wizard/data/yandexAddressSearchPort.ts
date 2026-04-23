import {
  fetchGeoBackendReverse,
  fetchGeoBackendSuggest,
  isGeoBackendConfigured,
  logGeoSuggestShortQuery,
} from '@/core/location-kit';
import { uiLogInfo } from '@/core/logger';
import { createSyncStorage } from '@/core/storage';

import type { AddressComponentKind, AddressSearchPort, AddressSearchSuggestion } from './addressSearchTypes';

const SUGGESTIONS_CACHE_LIMIT = 200;
const RECENT_SUGGESTIONS_LIMIT = 12;
const addressSearchStorage = createSyncStorage({ id: 'listingWizard.geoBackendAddressSearch' });
const ADDRESS_SEARCH_STORAGE_KEY = '@satib/listing-wizard/geo-backend-address-search-v1';

type PersistedAddressSearchState = {
  recentSuggestions: AddressSearchSuggestion[];
  queryOrder: string[];
  suggestionsByQuery: Record<string, AddressSearchSuggestion[]>;
};

function normalize(value?: string): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function rememberLimited<K, V>(cache: Map<K, V>, key: K, value: V, limit: number): void {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  if (cache.size > limit) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
}

function mergeRecentSuggestions(
  prev: AddressSearchSuggestion[],
  next: AddressSearchSuggestion[],
): AddressSearchSuggestion[] {
  if (next.length === 0) return prev;
  const seen = new Set<string>();
  const merged: AddressSearchSuggestion[] = [];
  for (const item of [...next, ...prev]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
    if (merged.length >= RECENT_SUGGESTIONS_LIMIT) break;
  }
  return merged;
}

function toAddressKind(kindRaw: string | null | undefined): AddressComponentKind {
  const kind = normalize(kindRaw);
  if (kind === 'country') return 'country';
  if (kind === 'province' || kind === 'area' || kind === 'region') return 'region';
  if (kind === 'locality') return 'locality';
  if (kind === 'street') return 'street';
  if (kind === 'house') return 'house';
  return 'other';
}

function toSortRank(kind: AddressComponentKind): number {
  switch (kind) {
    case 'country':
      return 100;
    case 'region':
      return 80;
    case 'locality':
      return 60;
    case 'street':
      return 40;
    case 'house':
      return 20;
    default:
      return 90;
  }
}

/**
 * @deprecated kept for compatibility with existing imports.
 * `apiKey` is ignored after backend migration.
 */
export function createYandexAddressSearchPort(_apiKey: string): AddressSearchPort {
  return createGeoBackendAddressSearchPort();
}

export function createGeoBackendAddressSearchPort(): AddressSearchPort {
  const persisted = addressSearchStorage.getJson<PersistedAddressSearchState>(ADDRESS_SEARCH_STORAGE_KEY);
  const suggestionsCache = new Map<string, AddressSearchSuggestion[]>();
  const initialQueryOrder = Array.isArray(persisted?.queryOrder) ? persisted.queryOrder : [];
  const initialSuggestionsByQuery =
    persisted && typeof persisted.suggestionsByQuery === 'object' && persisted.suggestionsByQuery
      ? persisted.suggestionsByQuery
      : {};
  for (const key of initialQueryOrder) {
    const value = initialSuggestionsByQuery[key];
    if (Array.isArray(value)) suggestionsCache.set(key, value);
  }
  let recentSuggestions: AddressSearchSuggestion[] = Array.isArray(persisted?.recentSuggestions)
    ? persisted.recentSuggestions
    : [];

  const persistState = () => {
    const queryOrder = Array.from(suggestionsCache.keys()).slice(-SUGGESTIONS_CACHE_LIMIT);
    const suggestionsByQuery: Record<string, AddressSearchSuggestion[]> = {};
    for (const key of queryOrder) {
      suggestionsByQuery[key] = suggestionsCache.get(key) ?? [];
    }
    addressSearchStorage.setJson<PersistedAddressSearchState>(ADDRESS_SEARCH_STORAGE_KEY, {
      queryOrder,
      suggestionsByQuery,
      recentSuggestions: recentSuggestions.slice(0, RECENT_SUGGESTIONS_LIMIT),
    });
  };

  return {
    async searchSuggestions(query: string, signal?: AbortSignal): Promise<AddressSearchSuggestion[]> {
      const q = normalize(query);
      if (!q) return [...recentSuggestions];
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      if (q.length < 2) {
        if (q.length === 1) {
          logGeoSuggestShortQuery({ queryLength: q.length });
        }
        return [...recentSuggestions];
      }

      const cacheKey = q.toLowerCase();
      const cached = suggestionsCache.get(cacheKey);
      if (cached) {
        uiLogInfo('listingWizard.addressSearch.cache_hit', { queryLength: q.length, provider: 'backend' });
        return [...cached];
      }
      uiLogInfo('listingWizard.addressSearch.cache_miss', { queryLength: q.length, provider: 'backend' });

      const rows = await fetchGeoBackendSuggest(q, { signal });
      const mapped = rows
        .map((item, index) => {
          const latitude = Number(item.position?.lat);
          const longitude = Number(item.position?.lon);
          if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
          const title = normalize(item.title);
          const subtitle = normalize(item.subtitle);
          const formattedLabel = normalize(item.formattedAddress) || [title, subtitle].filter(Boolean).join(', ');
          if (!formattedLabel) return null;
          const kind = toAddressKind(item.kind);
          const primaryText = title || formattedLabel;
          const secondaryText = subtitle || undefined;
          const id = normalize(item.uri) || `geo-backend-${index}-${latitude}-${longitude}`;
          const suggestion: AddressSearchSuggestion = {
            id,
            primaryText,
            secondaryText,
            kind,
            sortRank: toSortRank(kind),
            position: { latitude, longitude },
            formattedLabel,
          };
          return suggestion;
        })
        .filter((item): item is AddressSearchSuggestion => Boolean(item));

      rememberLimited(suggestionsCache, cacheKey, mapped, SUGGESTIONS_CACHE_LIMIT);
      recentSuggestions = mergeRecentSuggestions(recentSuggestions, mapped);
      persistState();
      return [...mapped];
    },

    async reverseGeocode(latitude: number, longitude: number, signal?: AbortSignal) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      const payload = await fetchGeoBackendReverse(latitude, longitude, { signal });
      const formattedLabel = normalize(payload?.address_raw ?? '');
      if (!formattedLabel) return null;
      return { formattedLabel, position: { latitude, longitude } };
    },
  };
}

export function createAddressSearchPortWithFallback(): AddressSearchPort | null {
  if (!isGeoBackendConfigured()) return null;
  return createGeoBackendAddressSearchPort();
}
