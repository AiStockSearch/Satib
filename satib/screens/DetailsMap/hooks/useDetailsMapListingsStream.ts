import { useCallback, useEffect, useMemo, useState } from 'react';

import { adsApi } from '@/api/ads';
import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';
import { mapListingCardDisplay } from '@/domain/listingDisplay';
import { uiLogInfo } from '@/core/logger';
import type { AppStackParamList } from '@/navigation/types';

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

function mapAdToStreamItem(ad: any): DetailsMapStreamItem | null {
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
    ad?.locationSnapshot?.latitude ??
      ad?.latitude ??
      ad?.lat ??
      NaN
  );
  const rawLongitude = Number(
    ad?.locationSnapshot?.longitude ??
      ad?.longitude ??
      ad?.lng ??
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

export function useDetailsMapListingsStream(params: {
  source?: StreamSource;
  query?: StreamQuery;
  initialItemId?: string;
}) {
  const { source, query, initialItemId } = params;
  const streamMode = Boolean(source && query);

  const [items, setItems] = useState<DetailsMapStreamItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [leftPage, setLeftPage] = useState(1);
  const [rightPage, setRightPage] = useState(1);
  const [hasForwardData, setHasForwardData] = useState(true);
  const [isInitLoading, setIsInitLoading] = useState(false);
  const [isStepLoading, setIsStepLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = useCallback(
    async (page: number, perPage: number) => {
      if (!source || !query) return null;
      const cursor = String(Math.max(1, page));
      if (source === 'search') {
        const q = query as any;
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
      const q = query as any;
      return adsApi.searchAds({
        ...(q.listFilterParams ?? {}),
        sortBy: q.sortBy ?? 'views:desc',
        cursor,
        limit: perPage,
        categoryId: String(q.categoryId ?? '').trim() || undefined,
      });
    },
    [query, source]
  );

  useEffect(() => {
    if (!streamMode) return;
    let cancelled = false;
    setIsInitLoading(true);
    setError(null);
    setItems([]);
    setActiveIndex(0);
    setLeftPage(1);
    setRightPage(1);
    setHasForwardData(true);

    void fetchPage(1, 3)
      .then((resp) => {
        if (cancelled || !resp) return;
        const mapped = (resp.data ?? []).map(mapAdToStreamItem).filter(Boolean) as DetailsMapStreamItem[];
        uiLogInfo('details_map.stream.init.loaded', {
          source,
          page: 1,
          perPage: 3,
          count: mapped.length,
          ids: mapped.map((x) => x.id),
        });
        setItems(mapped);
        const initialIdx = mapped.findIndex((x) => x.id === initialItemId);
        const safeInitialIndex = initialIdx >= 0 ? initialIdx : Math.min(1, Math.max(0, mapped.length - 1));
        setActiveIndex(safeInitialIndex);
        setLeftPage(1);
        setRightPage(Math.max(1, mapped.length));
        // Some backend responses set `hasMore: false` on page=1 even when next items exist.
        // Treat a full initial window as forward-capable, then verify on step-by-step requests.
        setHasForwardData(
          resp.hasMore === true || Boolean(resp.nextCursor) || mapped.length >= 3
        );
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(joinHttpErrorMessage(getHttpErrorDto(err)?.message) || 'Не удалось загрузить объявления на карте');
      })
      .finally(() => {
        if (cancelled) return;
        setIsInitLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchPage, initialItemId, streamMode]);

  const goNext = useCallback(() => {
    if (!streamMode || isStepLoading) return;
    if (!hasForwardData) return;
    const targetPage = rightPage + 1;
    uiLogInfo('details_map.stream.next.request', {
      leftPage,
      rightPage,
      targetPage,
      currentIds: items.map((x) => x.id),
    });
    setIsStepLoading(true);
    setError(null);
    void fetchPage(targetPage, 1)
      .then((resp) => {
        const incoming = (resp?.data ?? []).map(mapAdToStreamItem).filter(Boolean) as DetailsMapStreamItem[];
        if (incoming.length === 0) {
          setHasForwardData(false);
          return;
        }
        const candidate = incoming[0];
        setItems((prev) => {
          const nextWindow = prev.length >= 3 ? [prev[1], prev[2], candidate] : [...prev, candidate];
          uiLogInfo('details_map.stream.next.applied', {
            targetPage,
            candidateId: candidate.id,
            nextIds: nextWindow.map((x) => x.id),
          });
          return nextWindow;
        });
        setLeftPage((prev) => prev + (items.length >= 3 ? 1 : 0));
        setRightPage(targetPage);
        setActiveIndex((prev) => {
          const nextLen = items.length >= 3 ? 3 : items.length + 1;
          return nextLen >= 2 ? 1 : 0;
        });
        // Keep moving forward while server confirms more pages or still returns one-item steps.
        setHasForwardData(
          resp?.hasMore === true || Boolean(resp?.nextCursor) || incoming.length > 0
        );
      })
      .catch((err: unknown) => {
        setError(joinHttpErrorMessage(getHttpErrorDto(err)?.message) || 'Не удалось загрузить следующий элемент');
      })
      .finally(() => {
        setIsStepLoading(false);
      });
  }, [fetchPage, hasForwardData, isStepLoading, items, rightPage, streamMode]);

  const goPrev = useCallback(() => {
    if (!streamMode || isStepLoading) return;
    if (leftPage <= 1) return;
    const targetPage = leftPage - 1;
    uiLogInfo('details_map.stream.prev.request', {
      leftPage,
      rightPage,
      targetPage,
      currentIds: items.map((x) => x.id),
    });
    setIsStepLoading(true);
    setError(null);
    void fetchPage(targetPage, 1)
      .then((resp) => {
        const incoming = (resp?.data ?? []).map(mapAdToStreamItem).filter(Boolean) as DetailsMapStreamItem[];
        if (incoming.length === 0) return;
        const candidate = incoming[0];
        setItems((prev) => {
          const nextWindow = prev.length >= 3 ? [candidate, prev[0], prev[1]] : [candidate, ...prev];
          uiLogInfo('details_map.stream.prev.applied', {
            targetPage,
            candidateId: candidate.id,
            nextIds: nextWindow.map((x) => x.id),
          });
          return nextWindow;
        });
        setLeftPage(targetPage);
        setRightPage((prev) => (items.length >= 3 ? prev - 1 : prev));
        setActiveIndex((prev) => {
          const nextLen = items.length >= 3 ? 3 : items.length + 1;
          return nextLen >= 2 ? 1 : 0;
        });
      })
      .catch((err: unknown) => {
        setError(joinHttpErrorMessage(getHttpErrorDto(err)?.message) || 'Не удалось загрузить предыдущий элемент');
      })
      .finally(() => {
        setIsStepLoading(false);
      });
  }, [fetchPage, isStepLoading, items.length, leftPage, streamMode]);

  const windowItems = useMemo(() => {
    return items;
  }, [items]);

  const currentItem = items[activeIndex] ?? null;

  return {
    streamMode,
    currentItem,
    windowItems,
    centerIndex: activeIndex,
    isInitLoading,
    isNextLoading: isStepLoading,
    error,
    canGoPrev: leftPage > 1,
    canGoNext: hasForwardData,
    goPrev,
    goNext,
  };
}
