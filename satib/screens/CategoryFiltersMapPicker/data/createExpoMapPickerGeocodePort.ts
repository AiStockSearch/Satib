import * as Location from 'expo-location';

import {
  centerOfBounds,
  isCoordinateInBounds,
  normalizeMapSearchQuery,
  type MapGeocodePort,
  type MapGeocodeSearchOptions,
} from '@/core/maps/fabric';

import {
  MAP_PICKER_DEFAULT_LAT,
  MAP_PICKER_DEFAULT_LNG,
} from '../CategoryFiltersMapPicker.constants';
import { formatReverseGeocodeAddressLabel } from '../utils/reverseGeocodeAddress';
import { MAP_PICKER_CITY_VIEW_BOUNDS, tryMatchCityByCoordinates } from './mapPickerListings';

export type CreateExpoMapPickerGeocodePortParams = {
  /** Когда reverse geocode и эвристика города не дали подпись (строка готовится в Connected, например Lingui). */
  coordinateFallbackLabel: (latitude: number, longitude: number) => string;
};

/**
 * Реализует {@link MapGeocodePort} для map-picker: локальные кандидаты по `MAP_PICKER_CITY_VIEW_BOUNDS`, затем
 * `expo-location` forward geocode; reverse — `reverseGeocodeAsync` + {@link formatReverseGeocodeAddressLabel}.
 *
 * Другой экран может создать порт с своим `coordinateFallbackLabel` и повторить цепочку из
 * `CategoryFiltersMapPickerScreen`: `searchByText` → `resolveDeterministicGeocodeCandidate` → `applySearchCandidate`
 * → обновление lat/lng/address → фокус камеры / маркер (см. `runAddressSearch` и `onPickPreset`).
 */
export function createExpoMapPickerGeocodePort(
  params: CreateExpoMapPickerGeocodePortParams
): MapGeocodePort {
  const { coordinateFallbackLabel } = params;

  return {
    searchByText: async (query: string, options?: MapGeocodeSearchOptions) => {
      const q = normalizeMapSearchQuery(query);
      if (!q) return [];
      const scope = options?.scope ?? 'city';
      const candidates = Object.entries(MAP_PICKER_CITY_VIEW_BOUNDS)
        .filter(([city]) => normalizeMapSearchQuery(city).includes(q))
        .map(([city, bounds]) => {
          const center = bounds
            ? centerOfBounds(bounds)
            : { latitude: MAP_PICKER_DEFAULT_LAT, longitude: MAP_PICKER_DEFAULT_LNG };
          return {
            id: city,
            title: city,
            latitude: center.latitude,
            longitude: center.longitude,
            precision: scope === 'city' ? ('city' as const) : ('house' as const),
          };
        });
      if (candidates.length === 0 && (q.includes('ташкент') || q.includes('tashkent'))) {
        candidates.push({
          id: 'tashkent-fallback',
          title: scope === 'city' ? 'Ташкент' : 'Ташкент, Амир Темур',
          latitude: 41.3111,
          longitude: 69.2797,
          precision: scope === 'city' ? 'city' : 'house',
        });
      }
      try {
        const providerResults = await Location.geocodeAsync(query);
        const byProvider = providerResults.map((item, index) => {
          const latitude = Number(item.latitude);
          const longitude = Number(item.longitude);
          const rawItem = item as { city?: string; street?: string; name?: string };
          const city = String(rawItem.city ?? '').trim();
          const street = String(rawItem.street ?? '').trim();
          const name = String(rawItem.name ?? '').trim();
          const titleParts = scope === 'city' ? [city || query] : [city, street, name];
          return {
            id: `provider-${index}-${latitude}-${longitude}`,
            title: titleParts.filter(Boolean).join(', ') || query.trim(),
            subtitle: city || undefined,
            latitude,
            longitude,
            precision: scope === 'city' ? ('city' as const) : ('house' as const),
          };
        });
        if (options?.nearBounds) {
          return byProvider
            .filter((x) => isCoordinateInBounds(x.latitude, x.longitude, options.nearBounds!))
            .slice(0, options?.limit ?? 5);
        }
        if (byProvider.length > 0) {
          return byProvider.slice(0, options?.limit ?? 5);
        }
      } catch {
        // Ignore provider geocode failure and use local fallback candidates.
      }
      return candidates.slice(0, options?.limit ?? 5);
    },

    reverseByCoordinate: async (latitude, longitude) => {
      try {
        const list = await Location.reverseGeocodeAsync({ latitude, longitude });
        const first = list[0];
        if (first) {
          const addressLabel = formatReverseGeocodeAddressLabel(first);
          if (addressLabel.length > 0) {
            return {
              addressLabel,
              city: String(first.city ?? '').trim() || undefined,
              district: String(first.district ?? '').trim() || undefined,
              countryCode: String(first.isoCountryCode ?? '').trim().toUpperCase() || undefined,
            };
          }
        }
      } catch {
        // Ignore provider failure and fallback to local heuristics.
      }

      const city = tryMatchCityByCoordinates(latitude, longitude);
      if (city) {
        return { addressLabel: city, city };
      }
      return {
        addressLabel: coordinateFallbackLabel(latitude, longitude),
      };
    },
  };
}
