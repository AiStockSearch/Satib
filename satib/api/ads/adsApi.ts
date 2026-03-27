import { createAuthenticatedAxiosClient, createPublicAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

import type {
  AdListItemDto,
  AdListResponseDto,
  AdsCursorPaginationResponseDto,
  ArchiveAdResponseDto,
  BumpFreeResponseDto,
  DirectPromoteAdDto,
  PromoteAdResponseDto,
} from './ads.types';

type AdsApiDeps = {
  baseUrl?: string | null;
};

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

export type GetAdsParams = {
  categoryId?: string;
  userId?: string;
  cursor?: string;
  limit?: number;
};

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
    const data = Array.isArray(x.data) ? x.data : Array.isArray(x.items) ? x.items : [];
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
    const resp = await http.get('/ads/my', { params: query });
    if (shouldLog) logger.info('ads.my.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeMyAdsResponse(resp.data);
  }

  function normalizeCursorAdsResponse(input: unknown): AdsCursorPaginationResponseDto {
    if (!input || typeof input !== 'object') {
      return { data: [], nextCursor: null, hasMore: false };
    }
    const x = input as any;
    const data = Array.isArray(x.data) ? x.data : Array.isArray(x.items) ? x.items : [];
    const nextCursor = typeof x.nextCursor === 'string' ? x.nextCursor : null;
    const hasMore = typeof x.hasMore === 'boolean' ? x.hasMore : Boolean(nextCursor);
    return { data, nextCursor, hasMore };
  }

  async function getAds(params: GetAdsParams = {}): Promise<AdsCursorPaginationResponseDto> {
    const query = {
      categoryId: params.categoryId,
      userId: params.userId,
      cursor: params.cursor,
      limit: params.limit,
    };
    if (shouldLog) logger.info('ads.list.request', redactFields({ queryKeys: Object.keys(query) }));
    const resp = await publicHttp.get('/ads', { params: query });
    if (shouldLog) logger.info('ads.list.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeCursorAdsResponse(resp.data);
  }

  async function getRecommendedAds(): Promise<AdListResponseDto> {
    if (shouldLog) logger.info('ads.recommended.request', redactFields({}));
    const resp = await publicHttp.get('/ads/recommended');
    if (shouldLog) logger.info('ads.recommended.response', redactFields({ status: resp.status, hasItems: Boolean(resp.data?.data?.length) }));
    return normalizeMyAdsResponse(resp.data);
  }

  async function promoteAd(adId: string, payload: DirectPromoteAdDto): Promise<PromoteAdResponseDto> {
    if (shouldLog) {
      logger.info('ads.promote.request', redactFields({ adId, method: payload?.method, servicesCount: payload?.services?.length ?? 0 }));
    }
    const resp = await http.post<PromoteAdResponseDto>(`/ads/${adId}/promote`, payload);
    if (shouldLog) logger.info('ads.promote.response', redactFields({ status: resp.status, resultStatus: resp.data?.status }));
    return resp.data;
  }

  async function bumpFree(adId: string): Promise<BumpFreeResponseDto> {
    if (shouldLog) logger.info('ads.bumpFree.request', redactFields({ adId }));
    const resp = await http.post<BumpFreeResponseDto>(`/ads/${adId}/bump-free`, {});
    if (shouldLog) logger.info('ads.bumpFree.response', redactFields({ status: resp.status, autoBump: resp.data?.autoBump }));
    return resp.data;
  }

  async function archiveAd(adId: string): Promise<ArchiveAdResponseDto> {
    if (shouldLog) logger.info('ads.archive.request', redactFields({ adId }));
    const resp = await http.patch<ArchiveAdResponseDto>(`/ads/${adId}/archive`, {});
    if (shouldLog) logger.info('ads.archive.response', redactFields({ status: resp.status, nextStatus: resp.data?.status }));
    return resp.data;
  }

  return {
    getAds,
    getRecommendedAds,
    getMyAds,
    promoteAd,
    bumpFree,
    archiveAd,
  };
}

export const adsApi = createAdsApi();

export type { AdListItemDto, AdListResponseDto };

