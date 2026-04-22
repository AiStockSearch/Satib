import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { fetchForwardGeocodeFirst, resolveAddressFromLatLng } from '@/core/location-kit';
import {
  composeListingAddressLabel,
  createAddressSearchPortWithFallback,
  createMockAddressSearchPort,
  type AddressSearchSuggestion,
  type ListingWizardAction,
  type ListingWizardLocation,
  type ListingWizardManualAddressForm,
} from '@/features/listing-wizard';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

const SEARCH_DEBOUNCE_MS = 400;

/** Сбрасываем ручные поля при новом выборе из поиска/геокодера, чтобы не смешивать с прошлым вводом. */
const STRUCTURED_ADDRESS_RESET: Pick<
  ListingWizardLocation,
  'street' | 'houseNumber' | 'apartment' | 'postalCode' | 'districtName'
> = {
  street: undefined,
  houseNumber: undefined,
  apartment: undefined,
  postalCode: undefined,
  districtName: undefined,
};

function formFromLocation(loc: ListingWizardLocation): ListingWizardManualAddressForm {
  return {
    regionName: loc.regionName ?? '',
    cityName: loc.cityName ?? '',
    districtName: loc.districtName ?? '',
    postalCode: loc.postalCode ?? '',
    street: loc.street ?? '',
    houseNumber: loc.houseNumber ?? '',
    apartment: loc.apartment ?? '',
  };
}

/** Подставляем индекс и «… район» из длинной строки OSM/Expo, пока пользователь не вносил структуру вручную. */
function enrichFormFromAddressLabel(loc: ListingWizardLocation): ListingWizardManualAddressForm {
  const base = formFromLocation(loc);
  const label = (loc.addressLabel ?? '').trim();
  if (!label) return base;

  let postalCode = base.postalCode;
  if (!postalCode) {
    const m = label.match(/\b(\d{6})\b/);
    if (m) postalCode = m[1];
  }

  let districtName = base.districtName;
  if (!districtName) {
    const m = label.match(/([^,]{0,100}район[^,]{0,40})/i);
    if (m) districtName = m[1].trim();
  }

  let houseNumber = base.houseNumber;
  if (!houseNumber) {
    const m = label.match(/(?:\bд\.?\s*|\bдом\s+)([0-9A-Za-zА-Яа-я\-\/]+)/i);
    if (m) houseNumber = m[1].trim();
  }

  return {
    ...base,
    postalCode,
    districtName,
    houseNumber,
  };
}

function trimForm(form: ListingWizardManualAddressForm): Pick<
  ListingWizardLocation,
  'regionName' | 'cityName' | 'districtName' | 'postalCode' | 'street' | 'houseNumber' | 'apartment'
> {
  const t = (s: string) => s.trim();
  return {
    regionName: t(form.regionName) || undefined,
    cityName: t(form.cityName) || undefined,
    districtName: t(form.districtName) || undefined,
    postalCode: t(form.postalCode) || undefined,
    street: t(form.street) || undefined,
    houseNumber: t(form.houseNumber) || undefined,
    apartment: t(form.apartment) || undefined,
  };
}

export type UseListingWizardStep1Options = {
  onGeolocationFailed?: () => void;
  /** Вызывается после того, как OSM+Expo не дали адрес и в черновик записан координатный fallback (`coordinateOnly`). */
  onReverseGeocodeCoordinateFallback?: () => void;
  /**
   * Текст для поля поиска карты, если геокод вернул только координаты: не подставляем строку с десятичными градусами в UI.
   * Обычно совпадает с плейсхолдером поиска (например «Адрес или место»).
   */
  coordinateFallbackSearchQuery?: string;
};

export function useListingWizardStep1(
  draftLocation: ListingWizardLocation,
  dispatch: React.Dispatch<ListingWizardAction>,
  options?: UseListingWizardStep1Options,
) {
  const coordinateFallbackSearchQuery = options?.coordinateFallbackSearchQuery ?? '';
  const port = useMemo(
    () => createAddressSearchPortWithFallback() ?? createMockAddressSearchPort(),
    [],
  );
  const [query, setQuery] = useState(draftLocation.addressLabel);
  const [suggestions, setSuggestions] = useState<AddressSearchSuggestion[]>([]);
  const [recentSuggestions, setRecentSuggestions] = useState<AddressSearchSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const requestSerialRef = useRef(0);
  const reverseGeocodeSerialRef = useRef(0);
  const manualAddressMapSubmitSerialRef = useRef(0);
  const mapSubmitAbortRef = useRef<AbortController | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [manualAddressMapSubmitLoading, setManualAddressMapSubmitLoading] = useState(false);
  const [manualAddressMapSubmitErrorKey, setManualAddressMapSubmitErrorKey] = useState<
    null | 'empty_query' | 'not_found'
  >(null);
  const onGeolocationFailedRef = useRef(options?.onGeolocationFailed);
  onGeolocationFailedRef.current = options?.onGeolocationFailed;
  const onReverseGeocodeCoordinateFallbackRef = useRef(options?.onReverseGeocodeCoordinateFallback);
  onReverseGeocodeCoordinateFallbackRef.current = options?.onReverseGeocodeCoordinateFallback;

  useEffect(() => {
    setQuery(draftLocation.addressLabel);
  }, [draftLocation.addressLabel, draftLocation.latitude, draftLocation.longitude]);

  const mergeRecentSuggestions = useCallback(
    (next: AddressSearchSuggestion[]) => {
      if (next.length === 0) return;
      setRecentSuggestions((prev) => {
        const seen = new Set<string>();
        const merged: AddressSearchSuggestion[] = [];
        for (const item of [...next, ...prev]) {
          if (seen.has(item.id)) continue;
          seen.add(item.id);
          merged.push(item);
          if (merged.length >= 12) break;
        }
        return merged;
      });
    },
    [],
  );

  useEffect(() => {
    const handle = setTimeout(() => {
      const q = query.trim();
      abortRef.current?.abort();
      if (!q) {
        setSuggestions(recentSuggestions);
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
          mergeRecentSuggestions(list);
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
  }, [mergeRecentSuggestions, port, query, recentSuggestions]);

  const selectSuggestion = useCallback(
    (s: AddressSearchSuggestion) => {
      const inferredCity = (s.secondaryText ?? '').trim();
      dispatch({
        type: 'DRAFT_SET_LOCATION',
        location: {
          addressLabel: s.formattedLabel,
          latitude: s.position.latitude,
          longitude: s.position.longitude,
          ...(inferredCity ? { cityName: inferredCity } : { cityName: undefined }),
          regionName: undefined,
          ...STRUCTURED_ADDRESS_RESET,
        },
      });
      setQuery(s.formattedLabel);
      setSuggestions([]);
      mergeRecentSuggestions([s]);
    },
    [dispatch, mergeRecentSuggestions],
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
            ...(parts.cityName ? { cityName: parts.cityName } : { cityName: undefined }),
            ...(parts.regionName ? { regionName: parts.regionName } : { regionName: undefined }),
            ...(parts.districtName ? { districtName: parts.districtName } : { districtName: undefined }),
            ...(parts.postalCode ? { postalCode: parts.postalCode } : { postalCode: undefined }),
            ...(parts.street ? { street: parts.street } : { street: undefined }),
            ...(parts.houseNumber ? { houseNumber: parts.houseNumber } : { houseNumber: undefined }),
            apartment: undefined,
          },
        });
        if (parts.coordinateOnly) {
          setQuery((prev) => {
            const t = prev.trim();
            if (t.length > 0) return prev;
            return coordinateFallbackSearchQuery;
          });
          onReverseGeocodeCoordinateFallbackRef.current?.();
        } else {
          setQuery(parts.label);
        }
      } catch {
        // сеть / отмена — оставляем координаты из предыдущего merge
      }
    },
    [coordinateFallbackSearchQuery, dispatch],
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

  const applyManualAddress = useCallback(
    (form: ListingWizardManualAddressForm) => {
      const patch = trimForm(form);
      const merged: ListingWizardLocation = { ...draftLocation, ...patch };
      const addressLabel = composeListingAddressLabel(merged);
      dispatch({
        type: 'DRAFT_SET_LOCATION',
        location: {
          ...patch,
          addressLabel,
        },
      });
      setQuery(addressLabel);
    },
    [dispatch, draftLocation],
  );

  const clearManualAddressMapSubmitError = useCallback(() => {
    setManualAddressMapSubmitErrorKey(null);
  }, []);

  const submitManualAddressToMap = useCallback(
    async (form: ListingWizardManualAddressForm): Promise<boolean> => {
      mapSubmitAbortRef.current?.abort();
      const ac = new AbortController();
      mapSubmitAbortRef.current = ac;
      const serial = ++manualAddressMapSubmitSerialRef.current;

      setManualAddressMapSubmitErrorKey(null);
      setManualAddressMapSubmitLoading(true);

      const patch = trimForm(form);
      const merged: ListingWizardLocation = { ...draftLocation, ...patch };
      const label = composeListingAddressLabel(merged);

      const endLoading = () => {
        if (serial === manualAddressMapSubmitSerialRef.current) {
          setManualAddressMapSubmitLoading(false);
        }
      };

      if (!label.trim()) {
        setManualAddressMapSubmitErrorKey('empty_query');
        endLoading();
        return false;
      }

      try {
        const hit = await fetchForwardGeocodeFirst(label, {
          acceptLanguage: 'ru',
          signal: ac.signal,
        });

        if (serial !== manualAddressMapSubmitSerialRef.current) {
          endLoading();
          return false;
        }

        if (ac.signal.aborted) {
          endLoading();
          return false;
        }

        if (!hit) {
          dispatch({
            type: 'DRAFT_SET_LOCATION',
            location: { ...patch, addressLabel: label },
          });
          setQuery(label);
          setManualAddressMapSubmitErrorKey('not_found');
          endLoading();
          return false;
        }

        const displayLabel = hit.displayName || label;
        const patchWithForwardDetails = {
          ...patch,
          ...(patch.street ? {} : hit.street ? { street: hit.street } : {}),
          ...(patch.houseNumber ? {} : hit.houseNumber ? { houseNumber: hit.houseNumber } : {}),
          ...(patch.cityName ? {} : hit.cityName ? { cityName: hit.cityName } : {}),
          ...(patch.regionName ? {} : hit.regionName ? { regionName: hit.regionName } : {}),
          ...(patch.districtName ? {} : hit.districtName ? { districtName: hit.districtName } : {}),
          ...(patch.postalCode ? {} : hit.postalCode ? { postalCode: hit.postalCode } : {}),
        };
        dispatch({
          type: 'DRAFT_SET_LOCATION',
          location: {
            ...patchWithForwardDetails,
            addressLabel: displayLabel,
            latitude: hit.latitude,
            longitude: hit.longitude,
          },
        });
        setQuery(displayLabel);
        endLoading();
        return true;
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') {
          endLoading();
          return false;
        }
        if (serial !== manualAddressMapSubmitSerialRef.current) {
          endLoading();
          return false;
        }
        dispatch({
          type: 'DRAFT_SET_LOCATION',
          location: { ...patch, addressLabel: label },
        });
        setQuery(label);
        setManualAddressMapSubmitErrorKey('not_found');
        endLoading();
        return false;
      }
    },
    [dispatch, draftLocation],
  );

  const addressForm = useMemo(() => enrichFormFromAddressLabel(draftLocation), [draftLocation]);

  return {
    searchQuery: query,
    setSearchQuery: setQuery,
    suggestions,
    searchLoading: loading,
    onSelectSuggestion: selectSuggestion,
    onMapPickCoordinate,
    onMyLocationPress,
    applyManualAddress,
    addressForm,
    submitManualAddressToMap,
    manualAddressMapSubmitLoading,
    manualAddressMapSubmitErrorKey,
    clearManualAddressMapSubmitError,
  };
}
