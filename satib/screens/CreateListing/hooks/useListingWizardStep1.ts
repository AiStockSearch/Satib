import * as Location from 'expo-location';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  createMockAddressSearchPort,
  type AddressSearchSuggestion,
  type ListingWizardAction,
  type ListingWizardLocation,
} from '@/features/listing-wizard';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

const SEARCH_DEBOUNCE_MS = 400;

function formatExpoReverseGeocode(address: Location.LocationGeocodedAddress): { label: string; cityName: string; regionName: string } {
  const parts = [
    address.city,
    address.district,
    address.street,
    address.name,
    address.postalCode,
    address.region,
    address.country,
  ]
    .map((x) => String(x ?? '').trim())
    .filter((x) => x.length > 0);

  // Убираем повторы соседних частей (часто `name` дублирует street+number).
  const deduped: string[] = [];
  for (const p of parts) {
    if (deduped[deduped.length - 1] === p) continue;
    deduped.push(p);
  }
  return {
    label: deduped.join(', '),
    cityName: String(address.city ?? '').trim(),
    regionName: String(address.region ?? '').trim(),
  };
}

function normalizeAddress(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

const OSM_REVERSE_CACHE_TTL_MS = 5 * 60 * 1000;
const osmReverseCache = new Map<string, { value: string; createdAtMs: number }>();

function buildOsmReverseCacheKey(latitude: number, longitude: number): string {
  return `${latitude.toFixed(6)}:${longitude.toFixed(6)}`;
}

export function __resetOsmReverseCacheForTests(): void {
  osmReverseCache.clear();
}

type OsmReverseGeocodeResult = {
  label: string;
  cityName: string;
  regionName: string;
};

function parseOsmAddressParts(payload: {
  address?: {
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    county?: string;
    state?: string;
    region?: string;
  };
}): { cityName: string; regionName: string } {
  const cityName = String(
    payload.address?.city ??
      payload.address?.town ??
      payload.address?.village ??
      payload.address?.municipality ??
      payload.address?.county ??
      ''
  ).trim();
  const regionName = String(payload.address?.state ?? payload.address?.region ?? '').trim();
  return { cityName, regionName };
}

async function resolveAddressByCoordinatesFromOsm(
  latitude: number,
  longitude: number
): Promise<OsmReverseGeocodeResult | null> {
  const lat = Number.isFinite(latitude) ? latitude : 0;
  const lng = Number.isFinite(longitude) ? longitude : 0;
  const cacheKey = buildOsmReverseCacheKey(lat, lng);
  const cached = osmReverseCache.get(cacheKey);
  const now = Date.now();
  if (cached && now - cached.createdAtMs < OSM_REVERSE_CACHE_TTL_MS) {
    return { label: cached.value, cityName: '', regionName: '' };
  }

  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(
    lng
  )}&accept-language=ru`;
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
    });
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as {
      display_name?: string;
      address?: {
        city?: string;
        town?: string;
        village?: string;
        municipality?: string;
        county?: string;
        state?: string;
        region?: string;
      };
    };
    if (!data.display_name) {
      return null;
    }
    const normalized = normalizeAddress(data.display_name);
    if (normalized.length > 0) {
      osmReverseCache.set(cacheKey, { value: normalized, createdAtMs: now });
      const parsed = parseOsmAddressParts(data);
      return {
        label: normalized,
        cityName: parsed.cityName,
        regionName: parsed.regionName,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export type UseListingWizardStep1Options = {
  onGeolocationFailed?: () => void;
};

export function useListingWizardStep1(
  draftLocation: ListingWizardLocation,
  dispatch: React.Dispatch<ListingWizardAction>,
  options?: UseListingWizardStep1Options,
) {
  const port = useMemo(() => createMockAddressSearchPort(), []);
  const [query, setQuery] = useState(draftLocation.addressLabel);
  const [suggestions, setSuggestions] = useState<AddressSearchSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const requestSerialRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const onGeolocationFailedRef = useRef(options?.onGeolocationFailed);
  onGeolocationFailedRef.current = options?.onGeolocationFailed;

  useEffect(() => {
    setQuery(draftLocation.addressLabel);
  }, [draftLocation.addressLabel, draftLocation.latitude, draftLocation.longitude]);

  useEffect(() => {
    const handle = setTimeout(() => {
      const q = query.trim();
      abortRef.current?.abort();
      if (!q) {
        setSuggestions([]);
        setLoading(false);
        return;
      }
      const ac = new AbortController();
      abortRef.current = ac;
      const serial = ++requestSerialRef.current;
      setLoading(true);
      void port
        .searchSuggestions(q, ac.signal)
        .then((list) => {
          if (serial !== requestSerialRef.current) return;
          setSuggestions(list);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          if (serial !== requestSerialRef.current) return;
          setSuggestions([]);
        })
        .finally(() => {
          if (serial === requestSerialRef.current) setLoading(false);
        });
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(handle);
  }, [query, port]);

  const selectSuggestion = useCallback(
    (s: AddressSearchSuggestion) => {
      const inferredCity = (s.secondaryText ?? '').trim();
      dispatch({
        type: 'DRAFT_SET_LOCATION',
        location: {
          addressLabel: s.formattedLabel,
          latitude: s.position.latitude,
          longitude: s.position.longitude,
          ...(inferredCity ? { cityName: inferredCity } : {}),
        },
      });
      setQuery(s.formattedLabel);
      setSuggestions([]);
    },
    [dispatch],
  );

  const applyReverseGeocode = useCallback(
    async (lat: number, lng: number) => {
      try {
        // Приоритет: OSM reverse geocode -> expo-location -> координаты.
        let label: string | null = null;
        let cityName = '';
        let regionName = '';
        if (!label) {
          const osm = await resolveAddressByCoordinatesFromOsm(lat, lng);
          if (osm) {
            label = osm.label;
            cityName = osm.cityName;
            regionName = osm.regionName;
          }
        }

        if (!label) {
          try {
            const list = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
            const first = list[0];
            if (first) {
              const formatted = formatExpoReverseGeocode(first);
              if (formatted.label.trim().length > 0) label = formatted.label;
              cityName = formatted.cityName;
              regionName = formatted.regionName;
            }
          } catch {
            // ignore → fallback below
          }
        }

        if (!label) {
          label = `Точка: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
        }

        if (label) {
          dispatch({
            type: 'DRAFT_SET_LOCATION',
            location: {
              addressLabel: label,
              latitude: lat,
              longitude: lng,
              ...(cityName ? { cityName } : {}),
              ...(regionName ? { regionName } : {}),
            },
          });
          setQuery(label);
        }
      } catch {
        // сеть / отмена — оставляем координаты из предыдущего merge
      }
    },
    [dispatch],
  );

  const onMapPickCoordinate = useCallback(
    (lat: number, lng: number) => {
      dispatch({
        type: 'DRAFT_SET_LOCATION',
        location: { latitude: lat, longitude: lng },
      });
      void applyReverseGeocode(lat, lng);
    },
    [dispatch, applyReverseGeocode],
  );

  const onMyLocationPress = useCallback(async () => {
    const res = await requestUserGeolocation();
    if (!res.ok) {
      onGeolocationFailedRef.current?.();
      return;
    }
    dispatch({
      type: 'DRAFT_SET_LOCATION',
      location: { latitude: res.latitude, longitude: res.longitude },
    });
    void applyReverseGeocode(res.latitude, res.longitude);
  }, [dispatch, applyReverseGeocode]);

  return {
    searchQuery: query,
    setSearchQuery: setQuery,
    suggestions,
    searchLoading: loading,
    onSelectSuggestion: selectSuggestion,
    onMapPickCoordinate,
    onMyLocationPress,
  };
}
