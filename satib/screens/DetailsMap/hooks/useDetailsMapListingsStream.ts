import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { adsApi } from '@/api/ads';
import { normalizeAdListItemDto } from '@/api/ads/normalizeAdListItemDto';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';
import { mapListingCardDisplay } from '@/domain/listingDisplay';
import { uiLogInfo } from '@/core/logger';
import type { AppStackParamList } from '@/navigation/types';

import {
  buildDisplayMarkers,
  type DisplayMarkerPoint,
  type RawMarkerPoint,
} from './detailsMapMarkerJitter';

type DetailsMapParams = AppStackParamList['DetailsMap'];
type StreamSource = NonNullable<DetailsMapParams['source']>;
type StreamQuery = NonNullable<DetailsMapParams['query']>;

export type DetailsMapStreamItem = {
  id: string;
  title: string;
  priceLabel: string;
  urgentLabel?: string;
  imageUris: string[];
  sellerPhone?: string;
  characteristicsLine?: string;
  address: string;
  latitude?: number;
  longitude?: number;
};

const INITIAL_PER_PAGE = 50;
const MAX_STREAM_PAGES = 100;

function readGeoPair(raw: unknown): { latitude?: number; longitude?: number } {
  if (!raw || typeof raw !== 'object') {
    return {};
  }
  const src = raw as Record<string, unknown>;
  const coords =
    (Array.isArray(src.coordinates) ? src.coordinates : undefined) ??
    (Array.isArray((src.geometry as any)?.coordinates) ? (src.geometry as any).coordinates : undefined);
  if (Array.isArray(coords) && coords.length >= 2) {
    const lng = Number(coords[0]);
    const lat = Number(coords[1]);
    return {
      latitude: Number.isFinite(lat) ? lat : undefined,
      longitude: Number.isFinite(lng) ? lng : undefined,
    };
  }
  return {
    latitude: Number(src.latitude ?? src.lat),
    longitude: Number(src.longitude ?? src.lng ?? src.lon),
  };
}

function mapAdToStreamItem(ad: any): DetailsMapStreamItem | null {
  const normalized = normalizeAdListItemDto(ad);
  const fromLocation = readGeoPair(ad?.location);
  const fromGeo = readGeoPair(ad?.geo);
  const fromMapPoint = readGeoPair(ad?.mapPoint);
  const fromCoordinates = readGeoPair(ad?.coordinates);
  const id = String(ad?.id ?? '').trim();
  const titleText = String(ad?.title ?? '').trim();
  const photos = Array.isArray(ad?.photos)
    ? ad.photos.map((photo: any) => String(photo?.url ?? '').trim()).filter(Boolean)
    : [];
  const preview = String(ad?.previewUrl ?? '').trim();
  const images = photos.length > 0 ? photos : preview.length > 0 ? [preview] : [];
  const paidStatusCodes = Array.isArray(ad?.paidStatus)
    ? ad.paidStatus.map((s: any) => String(s?.code ?? '').trim()).filter(Boolean)
    : [];

  const priceMode = ad?.isFree
    ? 'free'
    : ad?.isExchange
      ? 'exchange'
      : ad?.isNegotiable
        ? 'negotiable'
        : typeof ad?.price === 'number' && Number.isFinite(ad.price) && ad.price >= 0
          ? 'fixed'
          : 'missing';

  const display = mapListingCardDisplay({
    id,
    titleText,
    images,
    addressInput: {
      addressRaw: ad?.addressRaw ?? ad?.locationSnapshot?.addressLabel ?? null,
      address: ad?.address ?? ad?.location_line ?? null,
      locationLine: ad?.location_line ?? ad?.locationLine ?? null,
      city: ad?.city_name ?? ad?.locationSnapshot?.cityName ?? null,
      region: ad?.district_name ?? ad?.region_name ?? ad?.locationSnapshot?.districtName ?? null,
    },
    priceInput: {
      mode: priceMode,
      amount: typeof ad?.price === 'number' ? ad.price : undefined,
      currency: String(ad?.currency ?? '').trim() || undefined,
      paidStatusCodes,
    },
    promotionInput: {
      promotedNow: Boolean(ad?.status === 'ADVERTISED'),
      paidStatusCodes,
    },
    fallbackTitle: 'Объявление',
  });

  const urgentLabel = display.price.badges.includes('urgent') ? 'Срочно' : ad?.isPinned ? 'Топ' : undefined;
  const rawLatitude = Number(
    normalized?.locationSnapshot?.latitude ??
      normalized?.latitude ??
      ad?.locationSnapshot?.latitude ??
      ad?.locationSnapshot?.lat ??
      fromLocation.latitude ??
      fromGeo.latitude ??
      fromMapPoint.latitude ??
      fromCoordinates.latitude ??
      ad?.location?.latitude ??
      ad?.location?.lat ??
      ad?.latitude ??
      ad?.lat ??
      NaN
  );
  const rawLongitude = Number(
    normalized?.locationSnapshot?.longitude ??
      normalized?.longitude ??
      ad?.locationSnapshot?.longitude ??
      ad?.locationSnapshot?.lng ??
      fromLocation.longitude ??
      fromGeo.longitude ??
      fromMapPoint.longitude ??
      fromCoordinates.longitude ??
      ad?.location?.longitude ??
      ad?.location?.lng ??
      ad?.location?.lon ??
      ad?.longitude ??
      ad?.lng ??
      ad?.lon ??
      NaN
  );
  const latitude = Number.isFinite(rawLatitude) && rawLatitude !== 0 ? rawLatitude : undefined;
  const longitude = Number.isFinite(rawLongitude) && rawLongitude !== 0 ? rawLongitude : undefined;
  const characteristicsLine = '';
  const sellerPhone = undefined;

  if (!id) {
    return null;
  }
  return {
    id,
    title: display.titleText || 'Объявление',
    priceLabel: display.price.text || 'Цена не указана',
    urgentLabel,
    imageUris: images,
    sellerPhone,
    characteristicsLine,
    address: display.addressText || 'Адрес не указан',
    latitude,
    longitude,
  };
}

function toRawMarkerPoints(items: readonly DetailsMapStreamItem[]): RawMarkerPoint[] {
  const out: RawMarkerPoint[] = [];
  for (const it of items) {
    if (it.latitude == null || it.longitude == null) continue;
    out.push({ id: it.id, baseLat: it.latitude, baseLng: it.longitude });
  }
  return out;
}

export function useDetailsMapListingsStream(params: {
  source?: StreamSource;
  query?: StreamQuery;
  initialItemId?: string;
}): {
  markers: DisplayMarkerPoint[];
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  streamMode: boolean;
  isInitLoading: boolean;
  error: string | null;
  currentItemId: string | null;
  streamItems: DetailsMapStreamItem[];
  currentItem: DetailsMapStreamItem | null;
  canGoPrev: boolean;
  canGoNext: boolean;
  goPrev: () => void;
  goNext: () => void;
} {
  const { source, query, initialItemId } = params;
  const streamMode = Boolean(source && query);

  const streamParamsRef = useRef({ source, query });
  streamParamsRef.current = { source, query };

  const [streamItems, setStreamItems] = useState<DetailsMapStreamItem[]>([]);
  const [selectedId, setSelectedIdState] = useState<string | null>(null);
  const [isInitLoading, setIsInitLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = useCallback(async (page: number, perPage: number) => {
    const { source: s, query: q0 } = streamParamsRef.current;
    if (!s || !q0) return null;
    const cursor = String(Math.max(1, page));
    if (s === 'search') {
      const q = q0 as any;
      return adsApi.searchAds({
        query: String(q.query ?? '').trim() || undefined,
        sortBy: q.sortBy ?? 'views:desc',
        cursor,
        limit: perPage,
        categoryId: String(q.categoryId ?? '').trim() || undefined,
        location: String(q.region ?? '').trim() || undefined,
        minPrice: typeof q.minPrice === 'number' ? q.minPrice : undefined,
        maxPrice: typeof q.maxPrice === 'number' ? q.maxPrice : undefined,
        ...(q.dynamicAttributes ?? {}),
        displayCurrency: String(q.displayCurrency ?? '').trim() || undefined,
      });
    }
    const q = q0 as any;
    return adsApi.searchAds({
      ...(q.listFilterParams ?? {}),
      sortBy: q.sortBy ?? 'views:desc',
      cursor,
      limit: perPage,
      categoryId: String(q.categoryId ?? '').trim() || undefined,
    });
  }, []);

  const rawPoints = useMemo(() => toRawMarkerPoints(streamItems), [streamItems]);
  const selectableIds = useMemo(() => rawPoints.map((p) => p.id), [rawPoints]);

  const normalizeSelectedId = useCallback(
    (nextId: string | null, prevId: string | null): string | null => {
      if (nextId == null) {
        return null;
      }
      const normalized = String(nextId).trim();
      if (!normalized) {
        return null;
      }
      if (selectableIds.includes(normalized)) {
        return normalized;
      }
      if (prevId && selectableIds.includes(prevId)) {
        return prevId;
      }
      return selectableIds[0] ?? null;
    },
    [selectableIds]
  );

  const setSelectedId = useCallback(
    (nextId: string | null) => {
      setSelectedIdState((prevId) => normalizeSelectedId(nextId, prevId));
    },
    [normalizeSelectedId]
  );

  const markers = useMemo((): DisplayMarkerPoint[] => {
    if (rawPoints.length === 0) {
      return [];
    }
    const jitterFor = selectedId ?? rawPoints[0]!.id;
    return buildDisplayMarkers(rawPoints, jitterFor);
  }, [rawPoints, selectedId]);

  const streamRequestKey = useMemo(
    () => JSON.stringify({ s: source ?? null, q: query ?? null, initialItemId: initialItemId ?? null }),
    [source, query, initialItemId]
  );

  useEffect(() => {
    if (!streamMode) {
      return;
    }
    let cancelled = false;
    setIsInitLoading(true);
    setError(null);
    setStreamItems([]);
    setSelectedIdState(null);

    const run = async () => {
      const merged: DetailsMapStreamItem[] = [];
      let page = 1;
      for (let n = 0; n < MAX_STREAM_PAGES; n += 1) {
        if (cancelled) return;
        const resp = await fetchPage(page, INITIAL_PER_PAGE);
        if (cancelled || !resp) {
          return;
        }
        const batch = (resp.data ?? [])
          .map(mapAdToStreamItem)
          .filter(Boolean) as DetailsMapStreamItem[];
        merged.push(...batch);
        if (batch.length === 0) {
          break;
        }
        const hasMoreFromApi =
          Boolean(resp.hasMore) || Boolean(typeof resp.nextCursor === 'string' && resp.nextCursor.length > 0);
        if (!hasMoreFromApi) {
          break;
        }
        page += 1;
      }
      if (cancelled) {
        return;
      }
      setStreamItems(merged);
      const raw = toRawMarkerPoints(merged);
      const initial = String(initialItemId ?? '').trim();
      if (raw.length > 0) {
        if (initial && raw.some((p) => p.id === initial)) {
          setSelectedIdState(initial);
        } else {
          setSelectedIdState(raw[0]!.id);
        }
      } else {
        setSelectedIdState(null);
      }
      uiLogInfo('details_map.stream.init.loaded', {
        source,
        pages: 'cursor_stream',
        count: merged.length,
        withCoords: raw.length,
        ids: merged.map((x) => x.id),
      });
    };

    void run()
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(
          joinHttpErrorMessage(getHttpErrorDto(err)?.message) ||
            'Не удалось загрузить объявления на карте'
        );
      })
      .finally(() => {
        if (cancelled) return;
        setIsInitLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchPage, streamMode, streamRequestKey]);

  useEffect(() => {
    setSelectedIdState((prevId) => normalizeSelectedId(prevId, prevId));
  }, [normalizeSelectedId]);

  const currentItem = useMemo(
    () => streamItems.find((item) => item.id === selectedId) ?? null,
    [selectedId, streamItems]
  );

  const selectedIndex = useMemo(() => selectableIds.indexOf(selectedId ?? ''), [selectableIds, selectedId]);
  const canGoPrev = selectedIndex > 0;
  const canGoNext = selectedIndex >= 0 && selectedIndex < selectableIds.length - 1;

  const goPrev = useCallback(() => {
    if (!canGoPrev) return;
    const prevId = selectableIds[selectedIndex - 1] ?? null;
    setSelectedId(prevId);
  }, [canGoPrev, selectableIds, selectedIndex, setSelectedId]);

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    const nextId = selectableIds[selectedIndex + 1] ?? null;
    setSelectedId(nextId);
  }, [canGoNext, selectableIds, selectedIndex, setSelectedId]);

  return {
    markers,
    selectedId,
    setSelectedId,
    streamMode,
    isInitLoading,
    error,
    currentItemId: selectedId,
    streamItems,
    currentItem,
    canGoPrev,
    canGoNext,
    goPrev,
    goNext,
  };
}
