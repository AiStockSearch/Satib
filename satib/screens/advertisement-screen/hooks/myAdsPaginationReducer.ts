import type { AdListItemDto } from '@/api/ads/ads.types';

import type { AdvertisementItemModel, AdvertisementSortKey } from '@/types/advertisementScreen.types';

export type MyAdsQueryKeyParts = {
  search: string;
  statusId: 'all' | 'active' | 'unpublished' | 'moderation' | 'archive';
  sortId: AdvertisementSortKey;
  withPhotoFilterEnabled: boolean;
};

export function buildMyAdsQueryKey(parts: MyAdsQueryKeyParts): string {
  // Stable string key for in-memory cache and LRU.
  // Avoid JSON to keep it small and deterministic.
  const search = parts.search.trim().toLowerCase();
  return [
    `s=${encodeURIComponent(search)}`,
    `st=${parts.statusId}`,
    `so=${parts.sortId}`,
    `p=${parts.withPhotoFilterEnabled ? 1 : 0}`,
  ].join('|');
}

export type MyAdsCacheEntry = {
  key: string;
  pages: Record<number, AdvertisementItemModel[]>;
  /** Flattened view for quick reuse. */
  loadedItems: AdvertisementItemModel[];
  /** Сырые DTO из `GET /ads/my` по id — для republish / гидратации черновика. */
  loadedDtoById: Record<string, AdListItemDto>;
  /** Highest loaded page number (1-based). */
  page: number;
  total: number | null;
  hasMore: boolean;
  /** Background fetch in progress. */
  isFetching: boolean;
  errorText: string | null;
  /** latest-only guard */
  requestId: number;
  /** LRU clock */
  lastAccessAt: number;
};

export type MyAdsCacheState = {
  activeKey: string | null;
  entries: Record<string, MyAdsCacheEntry>;
  lruKeys: string[];
  maxEntries: number;
};

export function createInitialMyAdsCacheState(params?: { maxEntries?: number }): MyAdsCacheState {
  return {
    activeKey: null,
    entries: {},
    lruKeys: [],
    maxEntries: params?.maxEntries ?? 10,
  };
}

function recomputeLoadedItems(pages: Record<number, AdvertisementItemModel[]>): AdvertisementItemModel[] {
  const pageNums = Object.keys(pages)
    .map((x) => Number(x))
    .filter((n) => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);

  const out: AdvertisementItemModel[] = [];
  for (const p of pageNums) {
    out.push(...(pages[p] ?? []));
  }
  return out;
}

function touchLru(lruKeys: string[], key: string): string[] {
  const next = lruKeys.filter((k) => k !== key);
  next.push(key);
  return next;
}

function evictIfNeeded(state: MyAdsCacheState): MyAdsCacheState {
  const max = state.maxEntries;
  if (state.lruKeys.length <= max) return state;

  let entries = state.entries;
  let lruKeys = state.lruKeys;

  while (lruKeys.length > max) {
    const victim = lruKeys[0];
    lruKeys = lruKeys.slice(1);
    if (victim && entries[victim]) {
      const { [victim]: _omit, ...rest } = entries;
      entries = rest;
    }
    if (state.activeKey === victim) {
      state = { ...state, activeKey: null };
    }
  }

  return { ...state, entries, lruKeys };
}

export type MyAdsCacheAction =
  | { type: 'activate'; key: string; now: number }
  | { type: 'fetchStart'; key: string; requestId: number; now: number; resetPages: boolean }
  | {
      type: 'fetchSuccess';
      key: string;
      requestId: number;
      now: number;
      page: number;
      total: number | null;
      hasMore: boolean;
      /**
       * If true, replaces all cached pages with this page.
       * Useful for background refresh of page 1 to avoid mixing old page>1 with new page 1.
       */
      replaceAllPages: boolean;
      items: AdvertisementItemModel[];
      dtoByIdMerge?: Record<string, AdListItemDto>;
    }
  | { type: 'fetchError'; key: string; requestId: number; now: number; errorText: string }
  | { type: 'clearError'; key: string; now: number };

export function myAdsCacheReducer(state: MyAdsCacheState, action: MyAdsCacheAction): MyAdsCacheState {
  switch (action.type) {
    case 'activate': {
      const entry = state.entries[action.key];
      const nextEntries = entry
        ? {
            ...state.entries,
            [action.key]: { ...entry, lastAccessAt: action.now },
          }
        : state.entries;
      const next = evictIfNeeded({
        ...state,
        activeKey: action.key,
        entries: nextEntries,
        lruKeys: touchLru(state.lruKeys, action.key),
      });
      return next;
    }
    case 'fetchStart': {
      const prev = state.entries[action.key];
      const pages = action.resetPages ? {} : prev?.pages ?? {};
      const entry: MyAdsCacheEntry = {
        key: action.key,
        pages,
        loadedItems: action.resetPages ? [] : prev?.loadedItems ?? [],
        loadedDtoById: action.resetPages ? {} : prev?.loadedDtoById ?? {},
        page: action.resetPages ? 1 : prev?.page ?? 1,
        total: action.resetPages ? null : prev?.total ?? null,
        hasMore: action.resetPages ? false : prev?.hasMore ?? false,
        isFetching: true,
        errorText: null,
        requestId: action.requestId,
        lastAccessAt: action.now,
      };
      return evictIfNeeded({
        ...state,
        entries: { ...state.entries, [action.key]: entry },
        lruKeys: touchLru(state.lruKeys, action.key),
      });
    }
    case 'fetchSuccess': {
      const prev = state.entries[action.key];
      if (!prev || prev.requestId !== action.requestId) return state;
      const nextPages = action.replaceAllPages ? { [action.page]: action.items } : { ...prev.pages, [action.page]: action.items };
      const loadedItems = recomputeLoadedItems(nextPages);
      const nextDtoById = { ...prev.loadedDtoById, ...(action.dtoByIdMerge ?? {}) };
      const nextEntry: MyAdsCacheEntry = {
        ...prev,
        pages: nextPages,
        loadedItems,
        loadedDtoById: nextDtoById,
        page: Math.max(prev.page, action.page),
        total: action.total,
        hasMore: action.hasMore,
        isFetching: false,
        errorText: null,
        lastAccessAt: action.now,
      };
      return evictIfNeeded({
        ...state,
        entries: { ...state.entries, [action.key]: nextEntry },
        lruKeys: touchLru(state.lruKeys, action.key),
      });
    }
    case 'fetchError': {
      const prev = state.entries[action.key];
      if (!prev || prev.requestId !== action.requestId) return state;
      const nextEntry: MyAdsCacheEntry = {
        ...prev,
        isFetching: false,
        errorText: action.errorText,
        lastAccessAt: action.now,
      };
      return {
        ...state,
        entries: { ...state.entries, [action.key]: nextEntry },
        lruKeys: touchLru(state.lruKeys, action.key),
      };
    }
    case 'clearError': {
      const prev = state.entries[action.key];
      if (!prev) return state;
      return {
        ...state,
        entries: {
          ...state.entries,
          [action.key]: { ...prev, errorText: null, lastAccessAt: action.now },
        },
        lruKeys: touchLru(state.lruKeys, action.key),
      };
    }
    default:
      return state;
  }
}

