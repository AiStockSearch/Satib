import { resolveYandexGeocodeConfig } from '@/core/location-kit';
import { uiLogInfo } from '@/core/logger';
import { createSyncStorage } from '@/core/storage';

import type { AddressSearchPort, AddressSearchSuggestion, AddressComponentKind } from './addressSearchTypes';

type YandexAddressComponent = {
  kind?: string;
  name?: string;
};

type YandexGeoObject = {
  metaDataProperty?: {
    GeocoderMetaData?: {
      text?: string;
      precision?: string;
      Address?: {
        formatted?: string;
        Components?: YandexAddressComponent[];
      };
    };
  };
  Point?: {
    pos?: string;
  };
};

type YandexResponse = {
  response?: {
    GeoObjectCollection?: {
      featureMember?: Array<{ GeoObject?: YandexGeoObject }>;
    };
  };
};

function normalize(value?: string): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function parsePos(pos?: string): { latitude: number; longitude: number } | null {
  const [lonRaw, latRaw] = String(pos ?? '').trim().split(/\s+/);
  const longitude = Number.parseFloat(lonRaw ?? '');
  const latitude = Number.parseFloat(latRaw ?? '');
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  return { latitude, longitude };
}

function componentByKind(components: YandexAddressComponent[], kind: string): string | undefined {
  const found = components.find((item) => item.kind === kind)?.name;
  const normalized = normalize(found);
  return normalized || undefined;
}

function toKind(precision?: string): AddressComponentKind {
  switch (precision) {
    case 'house':
      return 'house';
    case 'street':
      return 'street';
    case 'locality':
      return 'locality';
    case 'area':
      return 'region';
    case 'country':
      return 'country';
    default:
      return 'other';
  }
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

const YANDEX_SUGGESTIONS_CACHE_LIMIT = 200;
const YANDEX_RECENT_SUGGESTIONS_LIMIT = 12;
const yandexAddressSearchStorage = createSyncStorage({ id: 'listingWizard.yandexAddressSearch' });
const YANDEX_ADDRESS_SEARCH_STORAGE_KEY = '@satib/listing-wizard/yandex-address-search-v1';

type PersistedAddressSearchState = {
  recentSuggestions: AddressSearchSuggestion[];
  queryOrder: string[];
  suggestionsByQuery: Record<string, AddressSearchSuggestion[]>;
};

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
    if (merged.length >= YANDEX_RECENT_SUGGESTIONS_LIMIT) break;
  }
  return merged;
}

export function createYandexAddressSearchPort(apiKey: string): AddressSearchPort {
  const persisted = yandexAddressSearchStorage.getJson<PersistedAddressSearchState>(
    YANDEX_ADDRESS_SEARCH_STORAGE_KEY,
  );
  const suggestionsCache = new Map<string, AddressSearchSuggestion[]>();
  const initialQueryOrder = Array.isArray(persisted?.queryOrder) ? persisted.queryOrder : [];
  const initialSuggestionsByQuery =
    persisted && typeof persisted.suggestionsByQuery === 'object' && persisted.suggestionsByQuery
      ? persisted.suggestionsByQuery
      : {};
  for (const key of initialQueryOrder) {
    const value = initialSuggestionsByQuery[key];
    if (Array.isArray(value)) {
      suggestionsCache.set(key, value);
    }
  }
  let recentSuggestions: AddressSearchSuggestion[] = Array.isArray(persisted?.recentSuggestions)
    ? persisted!.recentSuggestions
    : [];

  const persistState = () => {
    const queryOrder = Array.from(suggestionsCache.keys()).slice(-YANDEX_SUGGESTIONS_CACHE_LIMIT);
    const suggestionsByQuery: Record<string, AddressSearchSuggestion[]> = {};
    for (const key of queryOrder) {
      suggestionsByQuery[key] = suggestionsCache.get(key) ?? [];
    }
    yandexAddressSearchStorage.setJson<PersistedAddressSearchState>(YANDEX_ADDRESS_SEARCH_STORAGE_KEY, {
      queryOrder,
      suggestionsByQuery,
      recentSuggestions: recentSuggestions.slice(0, YANDEX_RECENT_SUGGESTIONS_LIMIT),
    });
  };

  return {
    async searchSuggestions(query: string, signal?: AbortSignal): Promise<AddressSearchSuggestion[]> {
      const q = normalize(query);
      if (!q) {
        return [...recentSuggestions];
      }
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

      const cacheKey = q.toLowerCase();
      const cached = suggestionsCache.get(cacheKey);
      if (cached) {
        uiLogInfo('listingWizard.addressSearch.cache_hit', { queryLength: q.length });
        return [...cached];
      }
      uiLogInfo('listingWizard.addressSearch.cache_miss', { queryLength: q.length });

      const url = `https://geocode-maps.yandex.ru/1.x/?apikey=${encodeURIComponent(
        apiKey,
      )}&format=json&lang=ru_RU&results=5&geocode=${encodeURIComponent(q)}`;
      const response = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal,
      });
      if (!response.ok) {
        return [...recentSuggestions];
      }
      const payload = (await response.json()) as YandexResponse;
      const members = payload.response?.GeoObjectCollection?.featureMember ?? [];
      const mapped = members
        .map((member, index) => {
          const geo = member.GeoObject;
          if (!geo) return null;
          const point = parsePos(geo.Point?.pos);
          if (!point) return null;
          const meta = geo.metaDataProperty?.GeocoderMetaData;
          const components = meta?.Address?.Components ?? [];
          const formattedLabel = normalize(meta?.Address?.formatted ?? meta?.text ?? q);
          if (!formattedLabel) return null;
          const city = componentByKind(components, 'locality');
          const district = componentByKind(components, 'district');
          const region = componentByKind(components, 'area');
          const street = componentByKind(components, 'street');
          const house = componentByKind(components, 'house');
          const primaryText = [street, house].filter(Boolean).join(', ') || formattedLabel;
          const secondaryText = [district, city, region].filter(Boolean).join(', ') || undefined;
          const kind = toKind(meta?.precision);
          const suggestion: AddressSearchSuggestion = {
            id: `yandex-${index}-${point.latitude}-${point.longitude}`,
            primaryText,
            secondaryText,
            kind,
            sortRank: toSortRank(kind),
            position: point,
            formattedLabel,
          };
          return suggestion;
        })
        .filter((item): item is AddressSearchSuggestion => Boolean(item));
      rememberLimited(suggestionsCache, cacheKey, mapped, YANDEX_SUGGESTIONS_CACHE_LIMIT);
      recentSuggestions = mergeRecentSuggestions(recentSuggestions, mapped);
      persistState();
      return [...mapped];
    },

    async reverseGeocode(latitude: number, longitude: number, signal?: AbortSignal) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      const url = `https://geocode-maps.yandex.ru/1.x/?apikey=${encodeURIComponent(
        apiKey,
      )}&format=json&lang=ru_RU&results=1&geocode=${encodeURIComponent(`${longitude},${latitude}`)}`;
      const response = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal,
      });
      if (!response.ok) return null;
      const payload = (await response.json()) as YandexResponse;
      const geo = payload.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
      if (!geo) return null;
      const point = parsePos(geo.Point?.pos);
      const formattedLabel = normalize(
        geo.metaDataProperty?.GeocoderMetaData?.Address?.formatted ??
          geo.metaDataProperty?.GeocoderMetaData?.text,
      );
      if (!point || !formattedLabel) return null;
      return { formattedLabel, position: point };
    },
  };
}

export function createAddressSearchPortWithFallback(): AddressSearchPort | null {
  const config = resolveYandexGeocodeConfig();
  if (!config.enabled || !config.apiKey) {
    return null;
  }
  return createYandexAddressSearchPort(config.apiKey);
}
