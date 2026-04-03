import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { getCheckFavoritePath, getFavoritePath } from '@/api/ads/adsEndpoints';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

export type CheckFavoriteResponseDto = { isFavorite: boolean };
export type AddFavoriteResponseDto = { added: boolean; favoriteId?: string; alreadyInFavorites?: boolean };
export type RemoveFavoriteResponseDto = { removed: boolean };

type FavoritesApiDeps = {
  baseUrl?: string | null;
};

export function createFavoritesApi(deps: FavoritesApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[favoritesApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  async function check(adId: string): Promise<CheckFavoriteResponseDto> {
    if (shouldLog) logger.info('favorites.check.request', redactFields({ adId }));
    const resp = await http.get<CheckFavoriteResponseDto>(getCheckFavoritePath(adId));
    if (shouldLog) logger.info('favorites.check.response', redactFields({ adId, status: resp.status, isFavorite: resp.data?.isFavorite }));
    return resp.data;
  }

  async function add(adId: string): Promise<AddFavoriteResponseDto> {
    if (shouldLog) logger.info('favorites.add.request', redactFields({ adId }));
    const resp = await http.post<AddFavoriteResponseDto>(getFavoritePath(adId), {});
    if (shouldLog) logger.info('favorites.add.response', redactFields({ adId, status: resp.status, added: resp.data?.added, alreadyInFavorites: resp.data?.alreadyInFavorites }));
    return resp.data;
  }

  async function remove(adId: string): Promise<RemoveFavoriteResponseDto> {
    if (shouldLog) logger.info('favorites.remove.request', redactFields({ adId }));
    const resp = await http.delete<RemoveFavoriteResponseDto>(getFavoritePath(adId));
    if (shouldLog) logger.info('favorites.remove.response', redactFields({ adId, status: resp.status, removed: resp.data?.removed }));
    return resp.data;
  }

  return { check, add, remove };
}

export const favoritesApi = createFavoritesApi();

