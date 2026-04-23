import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { fetchForwardGeocodeFirst, resolveAddressFromLatLng } from '@/core/location-kit';
import { houseComparableKey } from '@/core/location-kit/resolve/forwardSelection';
import { uiLogInfo, uiLogWarn } from '@/core/logger';
import {
  buildOrderedDedupedAddressParts,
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

/** Регион/страна и муниципальные «… район» не подходят для точки объявления — не показываем и не автоподставляем. */
function isLowPrecisionMapWizardSuggestion(s: AddressSearchSuggestion): boolean {
  if (s.kind === 'region' || s.kind === 'country') return true;
  if (/\bрайон\b/i.test(s.primaryText)) return true;
  return false;
}

function autoPickKindPriority(s: AddressSearchSuggestion): number {
  switch (s.kind) {
    case 'house':
      return 0;
    case 'street':
      return 1;
    case 'locality':
      return 2;
    case 'other':
      return 3;
    default:
      return 50;
  }
}

function pickBestAddressSearchSuggestion(candidates: AddressSearchSuggestion[]): AddressSearchSuggestion | null {
  const filtered = candidates.filter((s) => !isLowPrecisionMapWizardSuggestion(s));
  if (filtered.length === 0) return null;
  const sorted = [...filtered].sort((a, b) => {
    const d = autoPickKindPriority(a) - autoPickKindPriority(b);
    if (d !== 0) return d;
    return a.sortRank - b.sortRank;
  });
  return sorted[0] ?? null;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeForCompare(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

function isLikelyHouseNumber(value: string): boolean {
  // House identifiers in our markets should contain at least one digit (e.g. 12, 7A, 14/1).
  return /\d/.test(value);
}

function sanitizeHouseNumber(rawHouseNumber: string | undefined, street: string | undefined): string | undefined {
  const house = String(rawHouseNumber ?? '').trim();
  if (!house) return undefined;
  if (!isLikelyHouseNumber(house)) return undefined;

  const streetText = String(street ?? '').trim();
  if (!streetText) return house;

  const streetNormalized = normalizeForCompare(streetText);
  const houseNormalized = normalizeForCompare(house);

  if (houseNormalized === streetNormalized) {
    return undefined;
  }

  const stripped = house
    .replace(new RegExp(`^${escapeRegExp(streetText)}\\s*,\\s*`, 'i'), '')
    .trim();
  if (!stripped) return undefined;

  return normalizeForCompare(stripped) === streetNormalized ? undefined : stripped;
}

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

function compactAddressPart(value: string | undefined): string | undefined {
  const raw = String(value ?? '').trim();
  if (!raw) return undefined;
  const hadNoiseToken = /(^|[\s,])[_-]+($|[\s,])/.test(raw);
  const cleaned = raw
    .replace(/[,\s]+/g, ' ')
    .split(' ')
    .filter((token) => token !== '_' && token !== '-')
    .join(' ')
    .trim();
  if (cleaned !== raw || hadNoiseToken) {
    uiLogInfo('createListing.step1.address_part.compacted', {
      rawLength: raw.length,
      cleanedLength: cleaned.length,
      hadNoiseToken,
      becameEmpty: cleaned.length === 0,
    });
  }
  return cleaned.length > 0 ? cleaned : undefined;
}

function buildUnifiedAddressLabel(input: {
  houseNumber?: string;
  street?: string;
  districtName?: string;
  cityName?: string;
  regionName?: string;
  postalCode?: string;
  fallbackLabel?: string;
}): string {
  const parts = buildOrderedDedupedAddressParts({
    houseNumber: compactAddressPart(input.houseNumber),
    street: compactAddressPart(input.street),
    districtName: compactAddressPart(input.districtName),
    cityName: compactAddressPart(input.cityName),
    regionName: compactAddressPart(input.regionName),
    postalCode: compactAddressPart(input.postalCode),
  });
  if (parts.length > 1) return parts.join(', ');
  return String(input.fallbackLabel ?? '').trim();
}

function normalizeToken(value: string | undefined): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesNormalized(haystack: string | undefined, needle: string | undefined): boolean {
  const h = normalizeToken(haystack);
  const n = normalizeToken(needle);
  if (!n) return true;
  if (!h) return false;
  return h.includes(n);
}

function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

function distanceMeters(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const earthRadius = 6371000;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const lat1 = toRad(aLat);
  const lat2 = toRad(bLat);
  const hav =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(hav), Math.sqrt(1 - hav));
  return earthRadius * c;
}

type ParsedHouse = {
  primary: string;
  secondary?: string;
};

function parseHouseToken(value: string | undefined): ParsedHouse | null {
  const raw = normalizeToken(value);
  if (!raw) return null;

  const explicit = raw.match(
    /(?:дом\s*)?(\d+[a-zа-я]?)(?:\s*(?:с|стр|строение|к|корпус)\s*(\d+[a-zа-я]?))?/i,
  );
  if (explicit) {
    return {
      primary: explicit[1],
      secondary: explicit[2] || undefined,
    };
  }

  const slash = raw.match(/(\d+[a-zа-я]?)[\/-](\d+[a-zа-я]?)/i);
  if (slash) {
    return {
      primary: slash[1],
      secondary: slash[2],
    };
  }

  const simple = raw.match(/(\d+[a-zа-я]?)/i);
  if (!simple) return null;
  return { primary: simple[1] };
}

function matchHouseWithPartialSupport(input: {
  expectedHouse?: string;
  actualHouse?: string;
  displayName?: string;
}): { ok: boolean; partial: boolean } {
  const expected = parseHouseToken(input.expectedHouse);
  if (!expected) return { ok: true, partial: false };

  const exactByText =
    includesNormalized(input.actualHouse, input.expectedHouse) ||
    includesNormalized(input.displayName, input.expectedHouse);
  if (exactByText) return { ok: true, partial: false };

  const expHouseKey = houseComparableKey(input.expectedHouse);
  if (expHouseKey) {
    if (houseComparableKey(input.actualHouse) === expHouseKey) return { ok: true, partial: false };
    const displayKey = houseComparableKey(input.displayName);
    if (displayKey.includes(expHouseKey)) return { ok: true, partial: false };
  }

  const candidate = parseHouseToken(input.actualHouse) ?? parseHouseToken(input.displayName);
  if (!candidate) return { ok: false, partial: false };
  if (candidate.primary !== expected.primary) return { ok: false, partial: false };

  // Частичный матч допустим: основной номер совпал, но строение/корпус потерялись.
  if (expected.secondary && !candidate.secondary) return { ok: true, partial: true };
  if (!expected.secondary) return { ok: true, partial: false };
  return { ok: candidate.secondary === expected.secondary, partial: false };
}

function isForwardHitCompatible(input: {
  cityName?: string;
  street?: string;
  houseNumber?: string;
  queryUsed?: string | null;
  hit: {
    displayName?: string;
    cityName?: string;
    street?: string;
    houseNumber?: string;
  };
}): boolean {
  const expectedCity = compactAddressPart(input.cityName);
  const expectedStreet = compactAddressPart(input.street);
  const expectedHouse = sanitizeHouseNumber(input.houseNumber, input.street);
  const display = String(input.hit.displayName ?? '').trim();
  const actualCity = String(input.hit.cityName ?? '').trim();
  const actualStreet = String(input.hit.street ?? '').trim();
  const actualHouse = String(input.hit.houseNumber ?? '').trim();

  if (expectedCity) {
    const cityOk =
      includesNormalized(actualCity, expectedCity) ||
      includesNormalized(display, expectedCity) ||
      includesNormalized(input.queryUsed ?? '', expectedCity);
    if (!cityOk) return false;
  }

  if (expectedStreet) {
    const streetOk =
      includesNormalized(actualStreet, expectedStreet) ||
      includesNormalized(display, expectedStreet) ||
      includesNormalized(input.queryUsed ?? '', expectedStreet);
    if (!streetOk) return false;
  }

  if (expectedHouse) {
    const house = matchHouseWithPartialSupport({
      expectedHouse,
      actualHouse,
      displayName: display,
    });
    if (!house.ok) return false;
  }

  return true;
}

function buildForwardGeocodeQueries(input: Pick<
  ListingWizardLocation,
  'street' | 'houseNumber' | 'cityName' | 'regionName' | 'districtName' | 'postalCode'
>): string[] {
  const street = compactAddressPart(input.street);
  const houseNumber = sanitizeHouseNumber(input.houseNumber, street);
  const city = compactAddressPart(input.cityName);
  const region = compactAddressPart(input.regionName);
  const district = compactAddressPart(input.districtName);
  const postalCode = compactAddressPart(input.postalCode);

  const variants = [
    [street, houseNumber, city, region, postalCode],
    [street, houseNumber, city, region],
    [street, houseNumber, city],
    [street, city, region],
    [street, city],
  ];

  const dedup = new Set<string>();
  for (const parts of variants) {
    const query = parts.filter(Boolean).join(', ').trim();
    if (!query) continue;
    dedup.add(query);
  }
  return [...dedup];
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
  const recentSuggestionsRef = useRef(recentSuggestions);
  recentSuggestionsRef.current = recentSuggestions;
  const [loading, setLoading] = useState(false);
  const requestSerialRef = useRef(0);
  /** После reverse с карты не дергаем suggest — иначе под полем появляется «второй адрес», как будто нужно подтвердить. */
  const skipNextAddressPortSearchRef = useRef(false);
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

  const setSearchQuery = useCallback((next: string) => {
    skipNextAddressPortSearchRef.current = false;
    setQuery(next);
  }, []);

  const applyAddressSearchSuggestion = useCallback(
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

  useEffect(() => {
    const handle = setTimeout(() => {
      if (skipNextAddressPortSearchRef.current) {
        skipNextAddressPortSearchRef.current = false;
        setLoading(false);
        return;
      }
      const q = query.trim();
      abortRef.current?.abort();
      if (!q) {
        setSuggestions(recentSuggestionsRef.current);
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
          mergeRecentSuggestions(list);
          const best = pickBestAddressSearchSuggestion(list);
          setSuggestions([]);
          if (best) {
            skipNextAddressPortSearchRef.current = true;
            applyAddressSearchSuggestion(best);
          }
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
  }, [applyAddressSearchSuggestion, mergeRecentSuggestions, port, query]);

  const selectSuggestion = applyAddressSearchSuggestion;

  const applyReverseGeocode = useCallback(
    async (lat: number, lng: number) => {
      uiLogInfo('createListing.step1.reverse.pick_coordinate', {
        latitude: lat,
        longitude: lng,
      });
      const serial = ++reverseGeocodeSerialRef.current;
      try {
        const parts = await resolveAddressFromLatLng(lat, lng, {
          acceptLanguage: 'ru',
          coordinateFallbackPointLabel: 'Точка',
        });
        const normalizedHouseNumber = sanitizeHouseNumber(parts.houseNumber, parts.street);
        const normalizedReverseLabel = buildUnifiedAddressLabel({
          houseNumber: normalizedHouseNumber,
          street: parts.street,
          districtName: parts.districtName,
          cityName: parts.cityName,
          regionName: parts.regionName,
          postalCode: parts.postalCode,
          fallbackLabel: parts.label,
        });
        if (serial !== reverseGeocodeSerialRef.current) return;
        uiLogInfo('createListing.step1.reverse.resolved', {
          latitude: lat,
          longitude: lng,
          labelLength: String(parts.label ?? '').trim().length,
          provider: parts.provider ?? 'unknown',
          coordinateOnly: Boolean(parts.coordinateOnly),
          hasCityName: Boolean(String(parts.cityName ?? '').trim()),
          hasStreet: Boolean(String(parts.street ?? '').trim()),
          hasHouseNumber: Boolean(String(parts.houseNumber ?? '').trim()),
        });
        dispatch({
          type: 'DRAFT_SET_LOCATION',
          location: {
            addressLabel: normalizedReverseLabel || parts.label,
            latitude: lat,
            longitude: lng,
            ...(parts.cityName ? { cityName: parts.cityName } : { cityName: undefined }),
            ...(parts.regionName ? { regionName: parts.regionName } : { regionName: undefined }),
            ...(parts.districtName ? { districtName: parts.districtName } : { districtName: undefined }),
            ...(parts.postalCode ? { postalCode: parts.postalCode } : { postalCode: undefined }),
            ...(parts.street ? { street: parts.street } : { street: undefined }),
            ...(normalizedHouseNumber ? { houseNumber: normalizedHouseNumber } : { houseNumber: undefined }),
            apartment: undefined,
          },
        });
        if (parts.coordinateOnly) {
          setSuggestions([]);
          skipNextAddressPortSearchRef.current = true;
          setQuery((prev) => {
            const t = prev.trim();
            if (t.length > 0) return prev;
            return coordinateFallbackSearchQuery;
          });
          onReverseGeocodeCoordinateFallbackRef.current?.();
        } else {
          setSuggestions([]);
          skipNextAddressPortSearchRef.current = true;
          setQuery(normalizedReverseLabel || parts.label);
        }
      } catch {
        // сеть / отмена — оставляем координаты из предыдущего merge
      }
    },
    [coordinateFallbackSearchQuery, dispatch],
  );

  const onMapPickCoordinate = useCallback(
    (lat: number, lng: number) => {
      setSuggestions([]);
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
      const forwardQueries = buildForwardGeocodeQueries(merged);
      uiLogInfo('createListing.step1.forward.submit', {
        hasRegionName: Boolean(patch.regionName),
        hasCityName: Boolean(patch.cityName),
        hasDistrictName: Boolean(patch.districtName),
        hasStreet: Boolean(patch.street),
        hasHouseNumber: Boolean(patch.houseNumber),
        hasPostalCode: Boolean(patch.postalCode),
        queryLength: label.trim().length,
        fallbackQueryCount: forwardQueries.length,
      });

      const endLoading = () => {
        if (serial === manualAddressMapSubmitSerialRef.current) {
          setManualAddressMapSubmitLoading(false);
        }
      };

      if (!label.trim()) {
        uiLogWarn('createListing.step1.forward.blocked_empty_query');
        setManualAddressMapSubmitErrorKey('empty_query');
        endLoading();
        return false;
      }

      try {
        const queries = forwardQueries.length > 0 ? forwardQueries : [label];
        let hit: Awaited<ReturnType<typeof fetchForwardGeocodeFirst>> | null = null;
        let queryUsed: string | null = null;
        const hasStreetInput = Boolean(String(patch.street ?? '').trim());

        for (const query of queries) {
          if (hasStreetInput && query.length < 20) {
            uiLogInfo('createListing.step1.forward.query_skip_too_short', {
              queryLength: query.length,
            });
            continue;
          }
          uiLogInfo('createListing.step1.forward.query_try', {
            queryLength: query.length,
          });
          const candidate = await fetchForwardGeocodeFirst(query, {
            acceptLanguage: 'ru',
            signal: ac.signal,
          });
          if (
            candidate &&
            isForwardHitCompatible({
              cityName: patch.cityName,
              street: patch.street,
              houseNumber: patch.houseNumber,
              queryUsed: query,
              hit: candidate,
            })
          ) {
            const expectedHouse = sanitizeHouseNumber(patch.houseNumber, patch.street);
            const houseMatch = matchHouseWithPartialSupport({
              expectedHouse,
              actualHouse: candidate.houseNumber,
              displayName: candidate.displayName,
            });
            if (houseMatch.partial) {
              uiLogInfo('createListing.step1.forward.hit_partial_house_match', {
                queryLength: query.length,
              });
            }
            hit = candidate;
            queryUsed = query;
            break;
          }
          if (candidate) {
            uiLogWarn('createListing.step1.forward.hit_rejected_mismatch', {
              queryLength: query.length,
              hasCandidateCity: Boolean(String(candidate.cityName ?? '').trim()),
              hasCandidateStreet: Boolean(String(candidate.street ?? '').trim()),
              hasCandidateHouse: Boolean(String(candidate.houseNumber ?? '').trim()),
            });
          }
        }

        if (serial !== manualAddressMapSubmitSerialRef.current) {
          endLoading();
          return false;
        }

        if (ac.signal.aborted) {
          endLoading();
          return false;
        }

        if (!hit) {
          uiLogWarn('createListing.step1.forward.not_found', {
            queryLength: label.length,
            hasCityName: Boolean(patch.cityName),
            hasStreet: Boolean(patch.street),
            triedQueries: queries.length,
          });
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
        uiLogInfo('createListing.step1.forward.hit', {
          hasDisplayName: Boolean(hit.displayName),
          hasStreet: Boolean(hit.street),
          hasHouseNumber: Boolean(hit.houseNumber),
          hasCityName: Boolean(hit.cityName),
          hasRegionName: Boolean(hit.regionName),
          queryUsedLength: queryUsed?.length ?? null,
        });
        if (Number.isFinite(merged.latitude) && Number.isFinite(merged.longitude)) {
          const deltaMeters = Math.round(
            distanceMeters(
              Number(merged.latitude),
              Number(merged.longitude),
              Number(hit.latitude),
              Number(hit.longitude),
            ),
          );
          const isMismatch = deltaMeters > 300;
          uiLogInfo('createListing.step1.forward.roundtrip_compare', {
            inputLatitude: Number(merged.latitude),
            inputLongitude: Number(merged.longitude),
            outputLatitude: Number(hit.latitude),
            outputLongitude: Number(hit.longitude),
            deltaMeters,
            mismatchThresholdMeters: 300,
            isMismatch,
          });
          if (isMismatch) {
            uiLogWarn('createListing.step1.forward.roundtrip_mismatch', {
              deltaMeters,
              queryUsedLength: queryUsed?.length ?? null,
              hasStreetInput: Boolean(String(patch.street ?? '').trim()),
              hasHouseInput: Boolean(String(patch.houseNumber ?? '').trim()),
            });
          }
        }
        const patchWithForwardDetails = {
          ...patch,
          ...(patch.street ? {} : hit.street ? { street: hit.street } : {}),
          ...(patch.houseNumber
            ? {}
            : (() => {
                const normalizedHouseNumber = sanitizeHouseNumber(hit.houseNumber, patch.street || hit.street);
                return normalizedHouseNumber ? { houseNumber: normalizedHouseNumber } : {};
              })()),
          ...(patch.cityName ? {} : hit.cityName ? { cityName: hit.cityName } : {}),
          ...(patch.regionName ? {} : hit.regionName ? { regionName: hit.regionName } : {}),
          ...(patch.districtName ? {} : hit.districtName ? { districtName: hit.districtName } : {}),
          ...(patch.postalCode ? {} : hit.postalCode ? { postalCode: hit.postalCode } : {}),
        };
        const unifiedForwardLabel = buildUnifiedAddressLabel({
          houseNumber: patchWithForwardDetails.houseNumber,
          street: patchWithForwardDetails.street,
          districtName: patchWithForwardDetails.districtName,
          cityName: patchWithForwardDetails.cityName,
          regionName: patchWithForwardDetails.regionName,
          postalCode: patchWithForwardDetails.postalCode,
          fallbackLabel: displayLabel,
        });
        dispatch({
          type: 'DRAFT_SET_LOCATION',
          location: {
            ...patchWithForwardDetails,
            addressLabel: unifiedForwardLabel || displayLabel,
            latitude: hit.latitude,
            longitude: hit.longitude,
          },
        });
        setQuery(unifiedForwardLabel || displayLabel);
        endLoading();
        return true;
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') {
          uiLogInfo('createListing.step1.forward.aborted');
          endLoading();
          return false;
        }
        if (serial !== manualAddressMapSubmitSerialRef.current) {
          endLoading();
          return false;
        }
        uiLogWarn('createListing.step1.forward.failed', {
          error: e instanceof Error ? e.message : String(e),
          queryLength: label.length,
        });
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
    setSearchQuery,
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
