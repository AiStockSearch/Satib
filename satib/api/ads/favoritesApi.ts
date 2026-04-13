import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { getFavoritePath, getFavoritesBulkCheckPath, getFavoritesListPath } from '@/api/ads/adsEndpoints';
import { ConsoleLogger, redactFields } from '@/core/logger';

export type BulkCheckFavoritesDto = { ad_ids: string[] };
export type BulkCheckFavoritesResponseDto = { favorites: string[] };

export type CheckFavoriteResponseDto = { isFavorite: boolean };
export type AddFavoriteResponseDto = { added: boolean; favoriteId?: string; alreadyInFavorites?: boolean };
export type RemoveFavoriteResponseDto = { removed: boolean };

/** Swagger `FavoriteAdDto` — расширять по мере контракта бэка. */
export type FavoriteAdDto = {
  id: string;
  title?: string | null;
  price?: number | null;
  photos?: Array<{ url?: string | null } | Record<string, unknown>>;
  previewUrl?: string | null;
  region?: string | null;
  [k: string]: unknown;
};

type FavoritesApiDeps = {
  baseUrl?: string | null;
};

export function createFavoritesApi(deps: FavoritesApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[favoritesApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  async function bulkCheck(body: BulkCheckFavoritesDto): Promise<BulkCheckFavoritesResponseDto> {
    if (shouldLog) logger.info('favorites.bulkCheck.request', redactFields({ count: body.ad_ids.length }));
    const resp = await http.post<BulkCheckFavoritesResponseDto>(getFavoritesBulkCheckPath(), body);
    if (shouldLog) logger.info('favorites.bulkCheck.response', { status: resp.status });
    return resp.data;
  }

  async function listFavorites(): Promise<FavoriteAdDto[]> {
    if (shouldLog) logger.info('favorites.list.request', {});
    const resp = await http.get<FavoriteAdDto[]>(getFavoritesListPath());
    if (shouldLog) logger.info('favorites.list.response', { status: resp.status, count: resp.data?.length });
    return resp.data;
  }

  async function check(adId: string): Promise<CheckFavoriteResponseDto> {
    const id = adId.trim();
    if (!id) return { isFavorite: false };
    if (shouldLog) logger.info('favorites.check.request', redactFields({ adId }));
    const { favorites } = await bulkCheck({ ad_ids: [id] });
    const isFavorite = favorites.includes(id);
    if (shouldLog) logger.info('favorites.check.response', redactFields({ adId, isFavorite }));
    return { isFavorite };
  }

  async function add(adId: string): Promise<AddFavoriteResponseDto> {
    if (shouldLog) logger.info('favorites.add.request', redactFields({ adId }));
    const resp = await http.post<AddFavoriteResponseDto>(getFavoritePath(adId), {});
    if (shouldLog)
      logger.info('favorites.add.response', redactFields({ adId, status: resp.status, added: resp.data?.added }));
    return resp.data;
  }

  async function remove(adId: string): Promise<RemoveFavoriteResponseDto> {
    if (shouldLog) logger.info('favorites.remove.request', redactFields({ adId }));
    const resp = await http.delete<RemoveFavoriteResponseDto>(getFavoritePath(adId));
    if (shouldLog)
      logger.info('favorites.remove.response', redactFields({ adId, status: resp.status, removed: resp.data?.removed }));
    return resp.data;
  }

  return { bulkCheck, listFavorites, check, add, remove };
}

export const favoritesApi = createFavoritesApi();
