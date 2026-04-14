import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { resolveAddressFromLatLng } from '@/core/location-kit';
import {
  createMockAddressSearchPort,
  type AddressSearchSuggestion,
  type ListingWizardAction,
  type ListingWizardLocation,
} from '@/features/listing-wizard';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

const SEARCH_DEBOUNCE_MS = 400;

export type UseListingWizardStep1Options = {
  onGeolocationFailed?: () => void;
  /** Вызывается после того, как OSM+Expo не дали адрес и в черновик записан координатный fallback (`coordinateOnly`). */
  onReverseGeocodeCoordinateFallback?: () => void;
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
  const reverseGeocodeSerialRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const onGeolocationFailedRef = useRef(options?.onGeolocationFailed);
  onGeolocationFailedRef.current = options?.onGeolocationFailed;
  const onReverseGeocodeCoordinateFallbackRef = useRef(options?.onReverseGeocodeCoordinateFallback);
  onReverseGeocodeCoordinateFallbackRef.current = options?.onReverseGeocodeCoordinateFallback;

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
      const serial = ++reverseGeocodeSerialRef.current;
      try {
        const parts = await resolveAddressFromLatLng(lat, lng, {
          acceptLanguage: 'ru',
          coordinateFallbackPointLabel: 'Точка',
        });
        if (serial !== reverseGeocodeSerialRef.current) return;
        dispatch({
          type: 'DRAFT_SET_LOCATION',
          location: {
            addressLabel: parts.label,
            latitude: lat,
            longitude: lng,
            ...(parts.cityName ? { cityName: parts.cityName } : {}),
            ...(parts.regionName ? { regionName: parts.regionName } : {}),
          },
        });
        setQuery(parts.label);
        if (parts.coordinateOnly) {
          onReverseGeocodeCoordinateFallbackRef.current?.();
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
