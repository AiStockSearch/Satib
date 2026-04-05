import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';

import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';

import { adsApi } from '@/api/ads';
import type { GetMyAdsParams } from '@/api/ads/adsApi';
import type { AdListItemDto } from '@/api/ads/ads.types';
import { parseApiError } from '@/api/http/httpError';

import type { AdvertisementItemModel, AdvertisementSortKey } from '@/types/advertisementScreen.types';
import { sortAdvertisements } from '../Advertisement.sorting.utils';
import {
  buildMyAdsQueryKey,
  createInitialMyAdsCacheState,
  myAdsCacheReducer,
  type MyAdsQueryKeyParts,
} from './myAdsPaginationReducer';

const PAGE_SIZE = 10;
const MIN_OVERLAY_MS = 300;

type UseAdvertisementMyAdsPaginationParams = {
  selectedSortKey: AdvertisementSortKey;
  fullCatalogFallback: AdvertisementItemModel[];
  selectedStatusId: 'all' | 'active' | 'unpublished' | 'moderation' | 'archive';
  searchQuery: string;
};

export type UseAdvertisementMyAdsPaginationResult = {
  /**
   * Источник данных для `ScrollPaginatedFlatList`.
   * В remote-mode это только "base page 1" — последующие страницы добавляются через `listRef.appendItems()`.
   */
  items: AdvertisementItemModel[];
  /** Полный список загруженных элементов (base + appended) — для VM/модалок/резолверов. */
  loadedItems: AdvertisementItemModel[];
  listRef: React.RefObject<ScrollPaginatedFlatListHandle<AdvertisementItemModel> | null>;
  listHasMore: boolean;
  onListLoadMore: () => void;
  reload: () => void;
  isListLoading: boolean;
  isFetchingMore: boolean;
  errorText: string | null;
  retry: () => void;
  /**
   * Overlay loader (below header, above list) should be shown ONLY on cache miss.
   * When cache hit - data is shown immediately and refresh happens in background without overlay.
   */
  isOverlayLoading: boolean;
  overlayErrorText: string | null;
  onRetryOverlay: () => void;
};

function mapSortToBackend(sortKey: AdvertisementSortKey): NonNullable<GetMyAdsParams['sort']> {
  switch (sortKey) {
    case 'new':
      return 'date_desc';
    case 'old':
      return 'date_asc';
    case 'positive':
      return 'RANK_DESC';
    case 'negative':
      return 'RANK_ASC';
    case 'with-photo':
      // Backend не поддерживает сортировку по наличию фото.
      // Мы делаем сортировку по date_desc, а приоритет фото — клиентом в `sortAdvertisements`.
      return 'date_desc';
    default:
      return 'date_desc';
  }
}

function formatPriceText(price: number, _currency?: string): string {
  // UI сейчас фиксированно показывает "сум" — поэтому currency пока игнорируем.
  // Если backend начнёт отдавать другую валюту — поправим единым маппингом.
  return `${new Intl.NumberFormat('ru-RU').format(price)} сум`;
}

function readOptionalStringField(obj: unknown, field: string): string | null {
  if (!obj || typeof obj !== 'object') return null;
  const v = (obj as Record<string, unknown>)[field];
  if (typeof v !== 'string') return null;
  const s = v.trim();
  return s ? s : null;
}

function formatDayWord(days: number): string {
  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дня';
  return 'дней';
}

function resolveActiveStatusText(dto: AdListItemDto): string {
  const paidStatusArr = Array.isArray(dto.paidStatus) ? dto.paidStatus : [];
  const now = Date.now();
  const maxActiveUntilTs = paidStatusArr.reduce<number | null>((acc, item) => {
    const ts = Date.parse(String(item?.activeUntil ?? ''));
    if (Number.isNaN(ts)) return acc;
    return acc == null || ts > acc ? ts : acc;
  }, null);

  if (maxActiveUntilTs == null) return 'Активно';

  const daysLeft = Math.max(0, Math.ceil((maxActiveUntilTs - now) / (24 * 60 * 60 * 1000)));
  if (daysLeft <= 0) return 'Активно до конца дня';
  return `Активно еще ${daysLeft} ${formatDayWord(daysLeft)}`;
}

function mapBackendToUiItem(dto: AdListItemDto, _sortKey: AdvertisementSortKey): AdvertisementItemModel {
  const backendStatus = String(dto.status ?? '');
  const uiStatus =
    backendStatus === 'PENDING_MODERATION'
      ? 'moderation'
      : backendStatus === 'ARCHIVED'
        ? 'archive'
        : backendStatus === 'ACTIVE'
          ? 'active'
          : 'unpublished';

  const photos = Array.isArray(dto.photos) ? dto.photos : [];
  const sortedPhotos = [...photos].sort((a, b) => Number(a?.position ?? 0) - Number(b?.position ?? 0));
  const photoUrls = sortedPhotos.map((p) => String(p?.url ?? '')).filter(Boolean);
  const previewUrl = typeof dto.previewUrl === 'string' ? dto.previewUrl : undefined;
  const thumbnailUrl = previewUrl || photoUrls[0];

  const createdAt = typeof dto.createdAt === 'string' ? dto.createdAt : undefined;
  const views = typeof dto.views === 'number' ? dto.views : 0;
  const paidStatusArr = Array.isArray(dto.paidStatus) ? dto.paidStatus : [];
  const paidStatusCodes = paidStatusArr
    .map((x) => (typeof x?.code === 'string' ? x.code.trim() : ''))
    .filter(Boolean);

  return {
    id: String(dto.id ?? ''),
    title: String(dto.title ?? ''),
    priceText: typeof dto.price === 'number' ? formatPriceText(dto.price, dto.currency) : '—',
    locationText:
      String(readOptionalStringField(dto, 'addressRaw') ?? readOptionalStringField(dto, 'address') ?? '')
        .trim()
        .replace(/\s+/g, ' ') ||
      [readOptionalStringField(dto, 'city_name'), readOptionalStringField(dto, 'region_name')].filter(Boolean).join(', '),
    createdAt,
    score: views,
    hasPhoto: Boolean(thumbnailUrl),
    paidStatusCodes,
    photoUrls,
    thumbnailUrl,
    status: uiStatus,
    statusText:
      uiStatus === 'moderation'
        ? 'Проверяется модератором'
        : uiStatus === 'archive'
          ? 'В архиве'
          : uiStatus === 'unpublished'
            ? 'Неопубликованные'
            : resolveActiveStatusText(dto),
    statusHint: uiStatus === 'moderation' ? 'Обычно это занимает до 24 часов' : undefined,
    counts: { views, likes: 0, calls: 0, messages: 0 },
  };
}

export function useAdvertisementMyAdsPagination({
  selectedSortKey,
  fullCatalogFallback,
  selectedStatusId,
  searchQuery,
}: UseAdvertisementMyAdsPaginationParams): UseAdvertisementMyAdsPaginationResult {
  const listRef = useRef<ScrollPaginatedFlatListHandle<AdvertisementItemModel>>(null);
  const withPhotoFilterEnabled = selectedSortKey === 'with-photo';

  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(searchQuery);
  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      setDebouncedSearchQuery(searchQuery);
      return;
    }
    // Пустая строка — сразу (сброс фильтра / «Сбросить всё» без лишней задержки).
    if (searchQuery.trim() === '') {
      setDebouncedSearchQuery('');
      return;
    }
    const t = setTimeout(() => setDebouncedSearchQuery(searchQuery), 250);
    return () => clearTimeout(t);
  }, [searchQuery]);

  function mapStatusIdToBackend(statusId: UseAdvertisementMyAdsPaginationParams['selectedStatusId']) {
    switch (statusId) {
      case 'active':
        return 'ACTIVE' as const;
      case 'moderation':
        return 'PENDING_MODERATION' as const;
      case 'archive':
        return 'ARCHIVED' as const;
      case 'all':
      case 'unpublished':
      default:
        return undefined;
    }
  }

  const [cacheState, dispatchCache] = useReducer(
    myAdsCacheReducer,
    undefined,
    () => createInitialMyAdsCacheState({ maxEntries: 10 })
  );
  const requestSeqRef = useRef(0);

  const queryKeyParts = useMemo<MyAdsQueryKeyParts>(
    () => ({
      search: debouncedSearchQuery,
      statusId: selectedStatusId,
      sortId: mapSortToBackend(selectedSortKey),
      withPhotoFilterEnabled,
    }),
    [debouncedSearchQuery, selectedSortKey, selectedStatusId, withPhotoFilterEnabled]
  );
  const activeKey = useMemo(() => buildMyAdsQueryKey(queryKeyParts), [queryKeyParts]);

  // Fallback: сохраняем текущую детерминированную логику для тестов/запусков без backend.
  const fallbackFilteredCatalog = useMemo(() => {
    const q = debouncedSearchQuery.trim().toLowerCase();
    let out = fullCatalogFallback;

    if (selectedStatusId !== 'all') {
      out =
        selectedStatusId === 'active'
          ? out.filter((x) => x.status === 'active')
          : selectedStatusId === 'moderation'
            ? out.filter((x) => x.status === 'moderation')
            : selectedStatusId === 'archive'
              ? out.filter((x) => x.status === 'archive')
              : out.filter((x) => x.status === 'unpublished');
    }

    if (q.length > 0) {
      out = out.filter((x) => x.title.toLowerCase().includes(q));
    }

    return out;
  }, [debouncedSearchQuery, fullCatalogFallback, selectedStatusId]);

  const fallbackSortedCatalog = useMemo(
    () => sortAdvertisements(fallbackFilteredCatalog, selectedSortKey),
    [fallbackFilteredCatalog, selectedSortKey]
  );

  const [fallbackLoadedEnd, setFallbackLoadedEnd] = useState(PAGE_SIZE);
  useEffect(() => {
    setFallbackLoadedEnd(PAGE_SIZE);
  }, [selectedSortKey, selectedStatusId, debouncedSearchQuery]);

  const fallbackItems = useMemo(
    () => fallbackSortedCatalog.slice(0, fallbackLoadedEnd),
    [fallbackSortedCatalog, fallbackLoadedEnd]
  );
  const fallbackHasMore = fallbackLoadedEnd < fallbackSortedCatalog.length;

  const [reloadNonce, setReloadNonce] = useState(0);
  const [overlay, setOverlay] = useState<{ visible: boolean; kind: 'loading' | 'error'; startedAt: number; errorText: string | null }>(
    { visible: false, kind: 'loading', startedAt: 0, errorText: null }
  );

  const entry = cacheState.entries[activeKey];
  const cacheHit = Boolean(entry && (Object.keys(entry.pages).length > 0 || entry.loadedItems.length > 0));
  const cacheMiss = !cacheHit;
  const isRemoteEnabled = process.env.NODE_ENV !== 'test';

  const hideOverlayWithMinDuration = useCallback((startedAt: number) => {
    const elapsed = Date.now() - startedAt;
    const remaining = Math.max(0, MIN_OVERLAY_MS - elapsed);
    if (remaining === 0) {
      setOverlay((prev) => (prev.visible ? { ...prev, visible: false, errorText: null } : prev));
      return;
    }
    const t = setTimeout(() => {
      setOverlay((prev) => (prev.visible ? { ...prev, visible: false, errorText: null } : prev));
    }, remaining);
    return () => clearTimeout(t);
  }, []);

  const fetchPage = useCallback(
    async (params: { key: string; page: number; requestId: number; replaceAllPages: boolean }) => {
      const sort = mapSortToBackend(selectedSortKey);
      const status = mapStatusIdToBackend(selectedStatusId);
      const search = debouncedSearchQuery.trim().length > 0 ? debouncedSearchQuery : undefined;

      const resp = await adsApi.getMyAds({
        page: params.page,
        limit: PAGE_SIZE,
        sort,
        status,
        search,
      });

      const mapped = resp.data.map((x) => mapBackendToUiItem(x, selectedSortKey));
      const filtered = withPhotoFilterEnabled ? mapped.filter((x) => x.hasPhoto) : mapped;

      // "С фото" как filter: если страница пустая, пробуем подтянуть следующую (один шаг),
      // чтобы не показывать "пусто" при наличии фото дальше по пагинации.
      if (
        withPhotoFilterEnabled &&
        filtered.length === 0 &&
        typeof resp.total === 'number' &&
        params.page * PAGE_SIZE < resp.total
      ) {
        const resp2 = await adsApi.getMyAds({
          page: params.page + 1,
          limit: PAGE_SIZE,
          sort,
          status,
          search,
        });
        const mapped2 = resp2.data.map((x) => mapBackendToUiItem(x, selectedSortKey));
        const filtered2 = mapped2.filter((x) => x.hasPhoto);

        // Save both pages: current (empty after filter) and the next page.
        dispatchCache({
          type: 'fetchSuccess',
          key: params.key,
          requestId: params.requestId,
          now: Date.now(),
          page: params.page,
          total: resp.total,
          hasMore: typeof resp.total === 'number' ? (params.page + 1) * PAGE_SIZE < resp.total : resp2.data.length === PAGE_SIZE,
          replaceAllPages: params.replaceAllPages,
          items: filtered,
        });
        dispatchCache({
          type: 'fetchSuccess',
          key: params.key,
          requestId: params.requestId,
          now: Date.now(),
          page: params.page + 1,
          total: resp2.total,
          hasMore: typeof resp2.total === 'number' ? (params.page + 1) * PAGE_SIZE < resp2.total : resp2.data.length === PAGE_SIZE,
          replaceAllPages: false,
          items: filtered2,
        });
        return;
      }

      dispatchCache({
        type: 'fetchSuccess',
        key: params.key,
        requestId: params.requestId,
        now: Date.now(),
        page: params.page,
        total: resp.total,
        hasMore: typeof resp.total === 'number' ? params.page * PAGE_SIZE < resp.total : resp.data.length === PAGE_SIZE,
        replaceAllPages: params.replaceAllPages,
        items: filtered,
      });
    },
    [debouncedSearchQuery, selectedSortKey, selectedStatusId, withPhotoFilterEnabled]
  );

  useEffect(() => {
    dispatchCache({ type: 'activate', key: activeKey, now: Date.now() });
  }, [activeKey]);

  useEffect(() => {
    if (!isRemoteEnabled) return;

    const requestId = requestSeqRef.current + 1;
    requestSeqRef.current = requestId;

    // cache miss: show overlay while doing initial fetch
    const overlayStartedAt = Date.now();
    if (cacheMiss) {
      setOverlay({ visible: true, kind: 'loading', startedAt: overlayStartedAt, errorText: null });
    }

    // cache hit: show cached immediately, refresh in background without overlay
    dispatchCache({
      type: 'fetchStart',
      key: activeKey,
      requestId,
      now: Date.now(),
      resetPages: cacheMiss,
    });

    void (async () => {
      try {
        // Всегда merge страницы 1 в кэш: `replaceAllPages` стирает pages>1 и ломает пагинацию при фоновом refresh.
        await fetchPage({
          key: activeKey,
          page: 1,
          requestId,
          replaceAllPages: false,
        });
        // hide overlay only for miss
        if (cacheMiss) {
          const cleanup = hideOverlayWithMinDuration(overlayStartedAt);
          // eslint-disable-next-line @typescript-eslint/no-unused-expressions
          cleanup;
        }
      } catch (err) {
        const parsed = parseApiError(err, 'Не удалось загрузить объявления');
        const message = parsed.status === 401 ? 'Чтобы увидеть объявления, нужно войти в аккаунт.' : parsed.message;

        dispatchCache({ type: 'fetchError', key: activeKey, requestId, now: Date.now(), errorText: message });
        if (cacheMiss) {
          setOverlay({ visible: true, kind: 'error', startedAt: overlayStartedAt, errorText: message });
        }
      }
    })();
  }, [activeKey, cacheHit, cacheMiss, fetchPage, hideOverlayWithMinDuration, isRemoteEnabled, reloadNonce]);

  const remoteItems = entry?.loadedItems ?? [];

  // Клиентская сортировка для `with-photo` и поддержания UX-семантики.
  const sortedItems = useMemo(
    () => (isRemoteEnabled ? sortAdvertisements(remoteItems, selectedSortKey) : fallbackItems),
    [fallbackItems, isRemoteEnabled, remoteItems, selectedSortKey]
  );
  const sortedLoadedItems = sortedItems;

  const listHasMore =
    isRemoteEnabled ? Boolean(entry?.hasMore) : fallbackHasMore;

  const onListLoadMore = useCallback(() => {
    const ref = listRef.current;

    if (!isRemoteEnabled) {
      if (!fallbackHasMore) return;
      setFallbackLoadedEnd((prev) => Math.min(prev + PAGE_SIZE, fallbackSortedCatalog.length));
      // `ScrollPaginatedFlatList` скрывает спиннер только через cancel/appendItems.
      ref?.cancelLoadMore();
      return;
    }

    if (!entry || entry.isFetching) {
      ref?.cancelLoadMore();
      return;
    }
    if (!entry.hasMore) {
      ref?.cancelLoadMore();
      return;
    }

    const nextPage = (entry.page ?? 1) + 1;
    if (entry.pages[nextPage]) {
      ref?.cancelLoadMore();
      return;
    }

    const requestId = requestSeqRef.current + 1;
    requestSeqRef.current = requestId;

    dispatchCache({ type: 'fetchStart', key: activeKey, requestId, now: Date.now(), resetPages: false });
    void (async () => {
      try {
        await fetchPage({ key: activeKey, page: nextPage, requestId, replaceAllPages: false });
      } catch (err) {
        const parsed = parseApiError(err, 'Не удалось загрузить следующую страницу');
        const message = parsed.status === 401 ? 'Чтобы увидеть объявления, нужно войти в аккаунт.' : parsed.message;
        dispatchCache({ type: 'fetchError', key: activeKey, requestId, now: Date.now(), errorText: message });
      } finally {
        ref?.cancelLoadMore();
      }
    })();
  }, [
    activeKey,
    fallbackHasMore,
    fallbackSortedCatalog.length,
    isRemoteEnabled,
    entry,
    fetchPage,
  ]);

  const isListLoading = Boolean(isRemoteEnabled && cacheMiss && entry?.isFetching);
  const errorText = isRemoteEnabled ? (cacheMiss ? entry?.errorText ?? null : null) : null;

  return {
    items: sortedItems,
    loadedItems: sortedLoadedItems,
    listRef,
    listHasMore,
    onListLoadMore,
    reload: () => setReloadNonce((x) => x + 1),
    isListLoading,
    isFetchingMore: Boolean(isRemoteEnabled && entry?.isFetching && !cacheMiss),
    errorText,
    retry: () => setReloadNonce((x) => x + 1),
    isOverlayLoading: overlay.visible && overlay.kind === 'loading',
    overlayErrorText: overlay.visible && overlay.kind === 'error' ? overlay.errorText : null,
    onRetryOverlay: () => setReloadNonce((x) => x + 1),
  };
}

