import { createAuthenticatedAxiosClient, createPublicAxiosClient } from '@/api/http/axiosClient';
import {
  getAdDetailsPath,
  getAdsPath,
  getAdsRegionsListPath,
  getAdsRegionsTreePath,
  getArchiveAdPath,
  getBumpFreeAdPath,
  getMyAdsPath,
  getPromoteAdPath,
  getPromoteGroupPath,
  getRecommendedAdsPath,
  getResolveLocationPath,
  getSearchMapAdsPath,
  getSearchMapPointAdsPath,
  getSearchAdsPath,
  getUpdateAdPath,
} from '@/api/ads/adsEndpoints';
import { ConsoleLogger, redactFields } from '@/core/logger';
import { formatListingPriceText } from '@/utils/formatPrice';

import { normalizeAdListItemDto } from './normalizeAdListItemDto';
import { normalizeMapMarkersResponse } from './normalizeMapMarkerDto';
import { normalizeMapPointResponse } from './normalizeMapPointDto';

import type {
  AdListItemDto,
  AdListResponseDto,
  AdsCursorPaginationResponseDto,
  AdDetailsResponseDto,
  AdDetailsSellerDto,
  AdsRegionsListItemDto,
  AdsRegionsTreeChildDto,
  AdsRegionsTreeItemDto,
  ArchiveAdResponseDto,
  BumpFreeResponseDto,
  CreateAdDto,
  DirectPromoteAdDto,
  PromoteGroupDto,
  PromoteGroupResponseDto,
  PromoteAdResponseDto,
  ResolveLocationResponseDto,
  MapMarker,
  MapPoint,
  SearchMapParams,
  SearchMapPointParams,
  UpdateAdDto,
} from './ads.types';

type AdsApiDeps = {
  baseUrl?: string | null;
};

/**
 * Дополняет DTO деталей из плоских/legacy полей ответа (моки, промежуточные версии API).
 * Экспорт для unit-тестов нормализации полей.
 */
export function mergeAdDetailsResponse(data: AdDetailsResponseDto, requestedId: string): AdDetailsResponseDto {
  const x = data as AdDetailsResponseDto & {
    publishedAt?: string;
    createdAt?: string;
    views?: number;
    publicListingNumber?: string;
    photos?: Array<{ id: string; url: string }> | null;
    user?: {
      user?: {
        id?: string;
        name?: string | null;
        phone?: string | null;
        totalReviews?: number | null;
        rating?: number | null;
      } | null;
      phone?: string | null;
      avatarUrl?: string | null;
    } | null;
    price?: number | null;
    currency?: string | null;
    region_name?: string | null;
    city_name?: string | null;
    address?: string | null;
    addressRaw?: string | null;
    addressNorm?: string | null;
    attributes?: Record<string, unknown> | null;
    adNumber?: number | string | null;
    isFree?: boolean | null;
    isExchange?: boolean | null;
    isNegotiable?: boolean | null;
  };
  const lm = data.listingMeta;
  const listingNumber =
    (lm?.listingNumber != null && String(lm.listingNumber).trim().length > 0 && String(lm.listingNumber)) ||
    (x.adNumber != null && String(x.adNumber).trim().length > 0 ? String(x.adNumber) : '') ||
    (typeof x.publicListingNumber === 'string' && x.publicListingNumber.trim().length > 0 ? x.publicListingNumber : '') ||
    requestedId;
  const publishedAtRaw =
    (lm?.publishedAt != null && String(lm.publishedAt).trim().length > 0 && String(lm.publishedAt)) ||
    (typeof x.publishedAt === 'string' && x.publishedAt.length > 0 ? x.publishedAt : '') ||
    (typeof x.createdAt === 'string' && x.createdAt.length > 0 ? x.createdAt : '');
  let views = 0;
  if (typeof lm?.views === 'number' && Number.isFinite(lm.views)) {
    views = Math.max(0, Math.floor(lm.views));
  } else if (typeof x.views === 'number' && Number.isFinite(x.views)) {
    views = Math.max(0, Math.floor(x.views));
  }

  const s = data.seller as AdDetailsSellerDto | undefined;
  const legacyUser = x.user?.user ?? null;
  const legacyUserName = legacyUser?.name ?? '';
  const legacyRating = typeof legacyUser?.rating === 'number' ? legacyUser.rating : 0;
  const legacyTotalReviews = typeof legacyUser?.totalReviews === 'number' ? legacyUser.totalReviews : 0;
  const seller: AdDetailsSellerDto = {
    id: s?.id ?? legacyUser?.id ?? '',
    name: s?.name ?? legacyUserName,
    avatarUrl: s?.avatarUrl ?? x.user?.avatarUrl ?? null,
    ratingText: s?.ratingText ?? (legacyRating ? `${legacyRating.toFixed(1)}` : ''),
    reviewsText: s?.reviewsText ?? (legacyTotalReviews ? `${legacyTotalReviews}` : ''),
    reviewsUrl: s?.reviewsUrl ?? null,
    lastSeenText: s?.lastSeenText ?? '',
    replySpeedText: s?.replySpeedText ?? '',
    phone: s?.phone ?? legacyUser?.phone ?? x.user?.phone ?? null,
  };

  const images =
    Array.isArray(data.images) && data.images.length > 0
      ? data.images
      : Array.isArray(x.photos)
        ? x.photos.map((p) => ({ id: p.id, uri: p.url }))
        : [];

  const quickQuestions =
    Array.isArray(data.quickQuestions) && data.quickQuestions.length > 0
      ? data.quickQuestions
      : ['Здравствуйте! Актуально?', 'Можно фото/видео?', 'Какой торг возможен?', 'Где можно посмотреть?'];

  const characteristics =
    Array.isArray(data.characteristics) && data.characteristics.length > 0
      ? data.characteristics
      : (() => {
        const attrs = x.attributes;
        const attrPairs: Array<{ id: string; label: string; value: string }> = [];
        if (attrs && typeof attrs === 'object' && !Array.isArray(attrs)) {
          for (const [k, v] of Object.entries(attrs)) {
            const key = String(k ?? '').trim();
            if (!key) continue;
            if (v == null) continue;
            const label = key.replace(/_/g, ' ');
            let value = '';
            if (typeof v === 'boolean') value = v ? 'Да' : 'Нет';
            else if (typeof v === 'number' && Number.isFinite(v)) value = String(v);
            else if (typeof v === 'string') value = v.trim();
            else value = JSON.stringify(v);
            if (!value) continue;
            attrPairs.push({ id: `attr:${key}`, label, value });
          }
        }
        attrPairs.sort((a, b) => a.label.localeCompare(b.label, 'ru'));

        return [
          ...(x.price != null && x.currency
            ? [{ id: 'price', label: 'Цена', value: formatListingPriceText(`${x.price} ${x.currency}`) }]
            : []),
          ...attrPairs,
        ];
      })();

  const legacyPriceText =
    x.price != null && Number.isFinite(Number(x.price))
      ? `${x.price}${typeof x.currency === 'string' && x.currency.trim().length > 0 ? ` ${x.currency.trim()}` : ''}`
      : '';
  const mergedPriceText =
    typeof data.priceText === 'string' && data.priceText.trim().length > 0
      ? data.priceText.trim()
      : legacyPriceText;

  const legacyLocationTitle = [x.city_name, x.region_name]
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .map((v) => v.trim())
    .join(', ');
  const fullAddressTitle = [x.address, x.addressRaw, x.addressNorm]
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .map((v) => v.trim())[0];
  const mergedLocationTitle =
    typeof fullAddressTitle === 'string' && fullAddressTitle.length > 0
      ? normalizeDetailsLocationTitle(fullAddressTitle, x.city_name)
      : typeof data.locationTitle === 'string' && data.locationTitle.trim().length > 0
      ? data.locationTitle.trim()
      : legacyLocationTitle;

  const fallbackStatusTags =
    Array.isArray(data.statusTags) && data.statusTags.length > 0
      ? data.statusTags
      : [x.isFree ? 'Бесплатно' : null, x.isExchange ? 'Обмен' : null, x.isNegotiable ? 'Торг' : null].filter(
          (tag): tag is string => Boolean(tag)
        );

  return {
    ...data,
    priceText: formatListingPriceText(mergedPriceText),
    locationTitle: mergedLocationTitle,
    statusTags: fallbackStatusTags,
    listingMeta: {
      listingNumber,
      publishedAt: publishedAtRaw,
      views,
    },
    seller,
    images,
    quickQuestions,
    characteristics,
  };
}

function normalizeDetailsLocationTitle(rawAddress: string, cityName?: string | null): string {
  const address = String(rawAddress ?? '').trim();
  if (!address) return '';

  const city = String(cityName ?? '').trim();
  if (!city) return address;

  const addressLower = address.toLowerCase();
  const cityLower = city.toLowerCase();
  const hasCity = addressLower.includes(cityLower);
  const hasDistrict = /район|р-н/.test(addressLower);
  const hasStreetLikeToken = /улиц|ул\.|просп|пр-т|проезд|дом|д\.|кв\.|корп|мкр|переул|шоссе|наб\./.test(addressLower);
  const hasHouseNumber = /\d/.test(addressLower);

  if (hasCity && hasDistrict && !hasStreetLikeToken && !hasHouseNumber) {
    return city;
  }

  return address;
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

function parseAdsRegionsListItem(row: unknown): AdsRegionsListItemDto | null {
  if (!row || typeof row !== 'object') return null;
  const x = row as Record<string, unknown>;
  if (!isNonEmptyString(x.country_code) || !isNonEmptyString(x.code)) return null;
  return {
    country_code: String(x.country_code).trim(),
    code: String(x.code).trim(),
    name_ru: isNonEmptyString(x.name_ru) ? String(x.name_ru).trim() : '',
    name_uz: isNonEmptyString(x.name_uz) ? String(x.name_uz).trim() : '',
    name_tj: isNonEmptyString(x.name_tj) ? String(x.name_tj).trim() : '',
  };
}

function parseAdsRegionsTreeChild(row: unknown): AdsRegionsTreeChildDto | null {
  if (!row || typeof row !== 'object') return null;
  const x = row as Record<string, unknown>;
  if (!isNonEmptyString(x.code)) return null;
  return {
    code: String(x.code).trim(),
    name_ru: isNonEmptyString(x.name_ru) ? String(x.name_ru).trim() : '',
    name_uz: isNonEmptyString(x.name_uz) ? String(x.name_uz).trim() : '',
    name_tj: isNonEmptyString(x.name_tj) ? String(x.name_tj).trim() : '',
  };
}

function parseAdsRegionsTreeItem(row: unknown): AdsRegionsTreeItemDto | null {
  const base = parseAdsRegionsListItem(row);
  if (!base) return null;
  const x = row as Record<string, unknown>;
  const rawChildren = x.children;
  const children = Array.isArray(rawChildren)
    ? rawChildren.map(parseAdsRegionsTreeChild).filter((c): c is AdsRegionsTreeChildDto => c != null)
    : [];
  return { ...base, children };
}

/** Нормализация тела `GET /ads/regions` (Swagger Location). */
export function normalizeAdsRegionsListResponse(input: unknown): AdsRegionsListItemDto[] {
  if (!Array.isArray(input)) return [];
  return input.map(parseAdsRegionsListItem).filter((x): x is AdsRegionsListItemDto => x != null);
}

/** Нормализация тела `GET /ads/regions/tree` (Swagger Location). */
export function normalizeAdsRegionsTreeResponse(input: unknown): AdsRegionsTreeItemDto[] {
  if (!Array.isArray(input)) return [];
  return input.map(parseAdsRegionsTreeItem).filter((x): x is AdsRegionsTreeItemDto => x != null);
}

export type GetMyAdsParams = {
  search?: string;
  category_id?: string;
  status?:
  | 'DRAFT'
  | 'PENDING_MODERATION'
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'REJECTED'
  | 'BLOCKED';
  sort?: 'date_desc' | 'date_asc' | 'views_desc' | 'RANK_DESC' | 'RANK_ASC';
  expires_in?: 'soon' | 'expired';
  page?: number;
  limit?: number;
};

/** Сортировка публичных лент (`/ads`, `/search/ads`) — тот же enum, что у `getMyAds.sort` (см. backend-handoff-search-ads-query). */
export type PublicAdsListSort = NonNullable<GetMyAdsParams['sort']>;
export type AdsSearchSortBy = 'views:desc' | 'price:asc' | 'price:desc' | 'createdAt:desc' | 'createdAt:asc';

/**
 * Пока DTO публичных лент на стейдже не принимает `sort`, NestJS отдаёт 400:
 * `property sort should not exist`. После whitelist на API — выставить в `.env`:
 * `EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT=1`.
 */
export function publicCursorAdsQueryShouldSendSort(): boolean {
  return String(process.env.EXPO_PUBLIC_SATIB_ADS_PUBLIC_LIST_SORT ?? '').trim() === '1';
}

export type GetAdsParams = {
  query?: string;
  categoryId?: string;
  userId?: string;
  cursor?: string;
  limit?: number;
  sort?: PublicAdsListSort;
  sortBy?: AdsSearchSortBy;
  /** Фильтры листинга — имена согласованы с `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` (camelCase). */
  minPrice?: number;
  maxPrice?: number;
  /** Валюта отображения цены (Swagger: UZS, USD, KZT, TJS, …). */
  displayCurrency?: string;
  location?: string;
  condition?: 'any' | 'new' | 'used';
  /** Только объявления с обменом (если true — параметр уходит в query). */
  exchangeOnly?: boolean;
  ratingFrom?: number;
  ratingTo?: number;
  lat?: number;
  lng?: number;
  radiusKm?: number;
} & Record<string, string | number | boolean | undefined>;

/**
 * Собирает query для курсорных листингов: только определённые поля (без `undefined` / `null`).
 * Экспорт для Jest (контракт сериализации).
 */
export function buildCursorAdsQueryParams(params: GetAdsParams): Record<string, string | number | boolean> {
  const q: Record<string, string | number | boolean> = {};
  if (params.query != null && params.query.trim() !== '') q.query = params.query.trim();
  if (params.categoryId != null && params.categoryId !== '') q.categoryId = params.categoryId;
  if (params.userId != null && params.userId !== '') q.userId = params.userId;
  if (params.cursor != null && params.cursor !== '') q.cursor = params.cursor;
  if (params.limit != null && Number.isFinite(params.limit)) q.limit = params.limit;
  if (publicCursorAdsQueryShouldSendSort() && params.sort != null) q.sort = params.sort;
  if (params.minPrice != null && Number.isFinite(params.minPrice)) q.minPrice = params.minPrice;
  if (params.maxPrice != null && Number.isFinite(params.maxPrice)) q.maxPrice = params.maxPrice;
  /** Swagger: `region` (slug), не `location` — иначе Nest validation 400. */
  if (params.location != null && params.location.trim() !== '') q.region = params.location.trim();
  if (params.condition != null && params.condition !== 'any') q.condition = params.condition;
  if (params.exchangeOnly === true) q.exchangeOnly = true;
  if (params.ratingFrom != null && Number.isFinite(params.ratingFrom)) q.ratingFrom = params.ratingFrom;
  if (params.ratingTo != null && Number.isFinite(params.ratingTo)) q.ratingTo = params.ratingTo;
  if (params.lat != null && Number.isFinite(params.lat)) q.lat = params.lat;
  if (params.lng != null && Number.isFinite(params.lng)) q.lng = params.lng;
  if (params.radiusKm != null && Number.isFinite(params.radiusKm)) q.radiusKm = params.radiusKm;
  return q;
}

function mapLegacyPublicSortToSearchSortBy(sort?: PublicAdsListSort): AdsSearchSortBy | undefined {
  switch (sort) {
    case 'date_desc':
      return 'createdAt:desc';
    case 'date_asc':
      return 'createdAt:asc';
    case 'views_desc':
      return 'views:desc';
    default:
      return undefined;
  }
}

/**
 * `/ads/search` на backend принимает page/perPage + sortBy.
 * Для совместимости используем cursor как номер страницы (1-based string).
 */
export function buildSearchAdsQueryParams(params: GetAdsParams): Record<string, string | number | boolean> {
  const q: Record<string, string | number | boolean> = {};
  const reservedKeys = new Set([
    'query',
    'categoryId',
    'userId',
    'cursor',
    'limit',
    'sort',
    'sortBy',
    'minPrice',
    'maxPrice',
    'displayCurrency',
    'location',
    'condition',
    'exchangeOnly',
    'ratingFrom',
    'ratingTo',
    'lat',
    'lng',
    'radiusKm',
  ]);
  if (params.query != null && params.query.trim() !== '') q.query = params.query.trim();
  if (params.categoryId != null && params.categoryId !== '') q.categoryId = params.categoryId;
  if (params.userId != null && params.userId !== '') q.userId = params.userId;
  if (params.limit != null && Number.isFinite(params.limit)) q.perPage = Math.max(1, Math.floor(params.limit));
  const rawPage = Number(params.cursor);
  q.page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  q.sortBy = params.sortBy ?? mapLegacyPublicSortToSearchSortBy(params.sort) ?? 'views:desc';

  if (params.minPrice != null && Number.isFinite(params.minPrice)) q.minPrice = params.minPrice;
  if (params.maxPrice != null && Number.isFinite(params.maxPrice)) q.maxPrice = params.maxPrice;
  if (params.displayCurrency != null && params.displayCurrency.trim() !== '') {
    q.displayCurrency = params.displayCurrency.trim();
  }
  if (params.location != null && params.location.trim() !== '') q.region = params.location.trim();
  if (params.condition != null && params.condition !== 'any') q.condition = params.condition;
  if (params.exchangeOnly === true) q.exchangeOnly = true;
  if (params.ratingFrom != null && Number.isFinite(params.ratingFrom)) q.ratingFrom = params.ratingFrom;
  if (params.ratingTo != null && Number.isFinite(params.ratingTo)) q.ratingTo = params.ratingTo;
  if (params.lat != null && Number.isFinite(params.lat)) q.lat = params.lat;
  if (params.lng != null && Number.isFinite(params.lng)) q.lng = params.lng;
  if (params.radiusKm != null && Number.isFinite(params.radiusKm)) q.radiusKm = params.radiusKm;

  for (const [key, value] of Object.entries(params)) {
    if (reservedKeys.has(key)) continue;
    if (Object.prototype.hasOwnProperty.call(q, key)) continue;
    if (typeof value === 'string' && value.trim().length > 0) {
      q[key] = value.trim();
      continue;
    }
    if (typeof value === 'number' && Number.isFinite(value)) {
      q[key] = value;
      continue;
    }
    if (typeof value === 'boolean') {
      q[key] = value;
    }
  }
  return q;
}

export function createAdsApi(deps: AdsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const publicHttp = createPublicAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[adsApi]' });

  // In tests we don't want noisy console output; keep request logging for runtime only.
  const shouldLog = process.env.NODE_ENV !== 'test';

  function normalizeMyAdsResponse(input: unknown): AdListResponseDto {
    if (!input || typeof input !== 'object') {
      return { data: [], page: 1, perPage: 0, total: 0 };
    }
    const x = input as any;
    const rawList = Array.isArray(x.data) ? x.data : Array.isArray(x.items) ? x.items : [];
    const data = (rawList as unknown[])
      .map((row: unknown) => normalizeAdListItemDto(row))
      .filter((v: AdListItemDto | null): v is AdListItemDto => v != null);
    const page = typeof x.page === 'number' ? x.page : 1;
    const perPage =
      typeof x.perPage === 'number'
        ? x.perPage
        : typeof x.limit === 'number'
          ? x.limit
          : typeof x.pageSize === 'number'
            ? x.pageSize
            : data.length;
    const total = typeof x.total === 'number' ? x.total : data.length;
    return { data, page, perPage, total };
  }

  async function getMyAds(params: GetMyAdsParams): Promise<AdListResponseDto> {
    const query = {
      search: params.search,
      category_id: params.category_id,
      status: params.status,
      sort: params.sort,
      expires_in: params.expires_in,
      page: params.page,
      limit: params.limit,
    };

    if (shouldLog) logger.info('ads.my.request', redactFields({ queryKeys: Object.keys(query) }));
    const resp = await http.get(getMyAdsPath(), { params: query });
    if (shouldLog) logger.info('ads.my.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeMyAdsResponse(resp.data);
  }

  /**
   * Полная карточка объявления для редактирования/репаблиша.
   *
   * Важно: `/ads/my` может отдавать `categoryId` уровня родителя (например, "Работа"),
   * а реальный leaf category id приходит только в детальном ответе по `/ads/{id}`.
   * Для мастера публикации нам нужен именно leaf, поэтому нормализуем ответ через `normalizeAdListItemDto`.
   */
  async function getMyAdById(adId: string): Promise<AdListItemDto | null> {
    const id = String(adId ?? '').trim();
    if (!id) return null;
    if (shouldLog) logger.info('ads.myById.request', redactFields({ id }));
    const resp = await http.get(getAdDetailsPath(id));
    if (shouldLog) logger.info('ads.myById.response', redactFields({ status: resp.status, id }));

    const normalized =
      normalizeAdListItemDto(resp.data) ??
      normalizeAdListItemDto((resp.data as any)?.data) ??
      normalizeAdListItemDto((resp.data as any)?.item);
    return normalized;
  }

  function normalizeCursorAdsResponse(input: unknown): AdsCursorPaginationResponseDto {
    if (!input || typeof input !== 'object') {
      return { data: [], nextCursor: null, hasMore: false };
    }
    const x = input as any;
    const rawList = Array.isArray(x.data) ? x.data : Array.isArray(x.items) ? x.items : [];
    const data = (rawList as unknown[])
      .map((row) => normalizeAdListItemDto(row))
      .filter((v: AdListItemDto | null): v is AdListItemDto => v != null);
    const nextCursorFromCursor = typeof x.nextCursor === 'string' ? x.nextCursor : null;
    const hasMoreFromCursor = typeof x.hasMore === 'boolean' ? x.hasMore : Boolean(nextCursorFromCursor);
    if (hasMoreFromCursor || nextCursorFromCursor != null) {
      return { data, nextCursor: nextCursorFromCursor, hasMore: hasMoreFromCursor };
    }

    const page = typeof x.page === 'number' ? x.page : Number(x.page);
    const perPage = typeof x.perPage === 'number' ? x.perPage : Number(x.perPage);
    const total = typeof x.total === 'number' ? x.total : Number(x.total);
    const hasPageMeta = Number.isFinite(page) && Number.isFinite(perPage) && Number.isFinite(total);
    if (hasPageMeta) {
      const nextPage = Math.floor(page) + 1;
      const hasMore = Math.floor(page) * Math.floor(perPage) < Math.floor(total);
      return { data, nextCursor: hasMore ? String(nextPage) : null, hasMore };
    }
    return { data, nextCursor: null, hasMore: false };
  }

  async function getAds(params: GetAdsParams = {}): Promise<AdsCursorPaginationResponseDto> {
    const query = buildCursorAdsQueryParams(params);
    if (shouldLog) logger.info('ads.list.request', redactFields({ queryKeys: Object.keys(query) }));
    const resp = await publicHttp.get(getAdsPath(), { params: query });
    if (shouldLog) logger.info('ads.list.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeCursorAdsResponse(resp.data);
  }

  async function searchAds(params: GetAdsParams = {}): Promise<AdsCursorPaginationResponseDto> {
    const query = buildSearchAdsQueryParams(params);
    if (shouldLog) logger.info('ads.search.request', redactFields({ queryKeys: Object.keys(query) }));
    const resp = await publicHttp.get(getSearchAdsPath(), { params: query });
    if (shouldLog)
      logger.info('ads.search.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeCursorAdsResponse(resp.data);
  }

  async function searchMap(params: SearchMapParams): Promise<MapMarker[]> {
    const query: Record<string, number | string> = {
      bbox: `${params.sw_lng},${params.sw_lat},${params.ne_lng},${params.ne_lat}`,
    };
    if (params.categoryId != null && params.categoryId.trim().length > 0) {
      query.categoryId = params.categoryId.trim();
    }
    if (params.subcategorySlug != null && params.subcategorySlug.trim().length > 0) {
      query.af = params.subcategorySlug.trim();
    }
    if (shouldLog) logger.info('ads.searchMap.request', redactFields({ queryKeys: Object.keys(query) }));
    const resp = await publicHttp.get(getSearchMapAdsPath(), { params: query });
    if (shouldLog) {
      logger.info('ads.searchMap.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data) }));
    }
    const normalized = normalizeMapMarkersResponse(resp.data);
    if (__DEV__) {
      const rawList = Array.isArray((resp.data as any)?.items)
        ? (resp.data as any).items
        : Array.isArray((resp.data as any)?.data)
          ? (resp.data as any).data
          : [];
      const rawCount = rawList.length;
      const withoutCoordinates = rawList.filter((item: any) => {
        const lat = Number(item?.lat ?? item?.latitude ?? NaN);
        const lng = Number(item?.lng ?? item?.longitude ?? NaN);
        return !Number.isFinite(lat) || !Number.isFinite(lng);
      }).length;
      logger.info(
        'ads.searchMap.counts',
        redactFields({
          rawCount,
          normalizedCount: normalized.length,
          droppedWithoutCoordinates: withoutCoordinates,
        }),
      );
    }
    return normalized;
  }

  async function searchMapPoint(params: SearchMapPointParams): Promise<MapPoint | null> {
    const lat = Number(params.lat);
    const lng = Number(params.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    const query: Record<string, number | string> = { lat, lng };
    if (params.categoryId != null && params.categoryId.trim().length > 0) {
      query.categoryId = params.categoryId.trim();
    }
    if (params.subcategorySlug != null && params.subcategorySlug.trim().length > 0) {
      query.af = params.subcategorySlug.trim();
    }
    if (shouldLog) logger.info('ads.searchMapPoint.request', redactFields({ lat, lng }));
    const resp = await publicHttp.get(getSearchMapPointAdsPath(), {
      params: query,
    });
    if (shouldLog) logger.info('ads.searchMapPoint.response', redactFields({ status: resp.status, lat, lng }));
    return normalizeMapPointResponse(resp.data);
  }

  async function getRecommendedAds(): Promise<AdListResponseDto> {
    if (shouldLog) logger.info('ads.recommended.request', redactFields({}));
    // /ads/recommended требует Bearer JWT (см. swagger.security: bearer).
    const resp = await http.get(getRecommendedAdsPath());
    if (shouldLog) logger.info('ads.recommended.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeMyAdsResponse(resp.data);
  }

  async function getAdDetails(id: string): Promise<AdDetailsResponseDto> {
    if (shouldLog) logger.info('ads.details.request', redactFields({ id }));
    const resp = await http.get<AdDetailsResponseDto>(getAdDetailsPath(id));
    if (shouldLog) logger.info('ads.details.response', redactFields({ status: resp.status, id }));
    return mergeAdDetailsResponse(resp.data, id);
  }

  async function promoteAd(adId: string, payload: DirectPromoteAdDto): Promise<PromoteAdResponseDto> {
    if (shouldLog) {
      logger.info(
        'ads.promote.request',
        redactFields({
          adId,
          method: payload?.method,
          servicesCount: payload?.services?.length ?? 0,
          services: payload?.services?.map((service) => ({
            code: service.code,
            durationDays: service.durationDays,
          })),
          preferredCurrency: payload?.preferredCurrency ?? null,
        }),
      );
    }
    const resp = await http.post<PromoteAdResponseDto>(getPromoteAdPath(adId), payload);
    if (shouldLog) logger.info('ads.promote.response', redactFields({ status: resp.status, resultStatus: resp.data?.status }));
    return resp.data;
  }

  async function promoteGroup(payload: PromoteGroupDto): Promise<PromoteGroupResponseDto> {
    if (shouldLog) {
      logger.info('ads.promoteGroup.request', redactFields({
        method: payload?.method,
        itemsCount: payload?.items?.length ?? 0,
        servicesPerFirst: payload?.items?.[0]?.services?.length ?? 0,
      }));
    }
    const resp = await http.post<PromoteGroupResponseDto>(getPromoteGroupPath(), payload);
    if (shouldLog) {
      logger.info('ads.promoteGroup.response', redactFields({
        status: resp.status,
        hasRedirect: Boolean((resp.data as { redirectUrl?: string })?.redirectUrl),
        resultStatus: (resp.data as { status?: string })?.status,
      }));
    }
    return resp.data;
  }

  async function bumpFree(adId: string): Promise<BumpFreeResponseDto> {
    if (shouldLog) logger.info('ads.bumpFree.request', redactFields({ adId }));
    const resp = await http.post<BumpFreeResponseDto>(getBumpFreeAdPath(adId), {});
    if (shouldLog) logger.info('ads.bumpFree.response', redactFields({ status: resp.status, autoBump: resp.data?.autoBump }));
    return resp.data;
  }

  async function archiveAd(adId: string): Promise<ArchiveAdResponseDto> {
    if (shouldLog) logger.info('ads.archive.request', redactFields({ adId }));
    const resp = await http.patch<ArchiveAdResponseDto>(getArchiveAdPath(adId), {});
    if (shouldLog) logger.info('ads.archive.response', redactFields({ status: resp.status, nextStatus: resp.data?.status }));
    return resp.data;
  }

  async function resolveLocation(params: { latitude: number; longitude: number }): Promise<ResolveLocationResponseDto> {
    if (shouldLog) logger.info('ads.resolve.request', redactFields({ hasLat: Number.isFinite(params.latitude), hasLng: Number.isFinite(params.longitude) }));
    const resp = await http.post<ResolveLocationResponseDto>(getResolveLocationPath(), params);
    if (shouldLog) logger.info('ads.resolve.response', redactFields({ status: resp.status, hasRegionCode: Boolean(resp.data?.region_code) }));
    return resp.data;
  }

  async function getAdsRegionsList(): Promise<AdsRegionsListItemDto[]> {
    if (shouldLog) logger.info('ads.regions.request', redactFields({}));
    const resp = await http.get<unknown>(getAdsRegionsListPath());
    if (shouldLog) {
      logger.info(
        'ads.regions.response',
        redactFields({ status: resp.status, count: Array.isArray(resp.data) ? resp.data.length : 0 }),
      );
    }
    return normalizeAdsRegionsListResponse(resp.data);
  }

  async function getAdsRegionsTree(): Promise<AdsRegionsTreeItemDto[]> {
    if (shouldLog) logger.info('ads.regionsTree.request', redactFields({}));
    const resp = await http.get<unknown>(getAdsRegionsTreePath());
    if (shouldLog) {
      logger.info(
        'ads.regionsTree.response',
        redactFields({ status: resp.status, count: Array.isArray(resp.data) ? resp.data.length : 0 }),
      );
    }
    return normalizeAdsRegionsTreeResponse(resp.data);
  }

  async function createAd(payload: CreateAdDto): Promise<unknown> {
    if (shouldLog) {
      logger.info(
        'ads.create.request',
        redactFields({
          hasTitle: Boolean(payload?.title),
          hasCategoryId: Boolean(payload?.categoryId),
          hasCityName: Boolean(payload?.location?.city_name),
          hasRegion: Boolean(payload?.region),
          hasPrice: payload?.price != null,
          market: payload?.market,
        }),
      );
    }
    const resp = await http.post(getAdsPath(), payload);
    if (shouldLog) logger.info('ads.create.response', redactFields({ status: resp.status }));
    return resp.data;
  }

  async function updateAd(adId: string, payload: UpdateAdDto): Promise<unknown> {
    if (shouldLog) {
      logger.info(
        'ads.update.request',
        redactFields({
          adId,
          hasTitle: Boolean(payload?.title),
          hasCategoryId: Boolean(payload?.categoryId),
          hasCityName: Boolean(payload?.location?.city_name),
          hasPhotoOrder: Boolean(payload?.photoOrder?.length),
        }),
      );
    }
    const resp = await http.patch(getUpdateAdPath(adId), payload);
    if (shouldLog) logger.info('ads.update.response', redactFields({ status: resp.status, adId }));
    return resp.data;
  }

  return {
    getAds,
    searchAds,
    searchMap,
    searchMapPoint,
    getRecommendedAds,
    getAdDetails,
    getMyAds,
    getMyAdById,
    promoteAd,
    promoteGroup,
    bumpFree,
    archiveAd,
    resolveLocation,
    getAdsRegionsList,
    getAdsRegionsTree,
    createAd,
    updateAd,
  };
}

export const adsApi = createAdsApi();

export type { AdListItemDto, AdListResponseDto, AdDetailsResponseDto };

